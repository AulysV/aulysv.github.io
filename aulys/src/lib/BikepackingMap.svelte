<script lang="ts">
  import { onMount } from "svelte";
  import "leaflet/dist/leaflet.css";

  type TrackPoint = {
    lat: number;
    lon: number;
    elevation: number | null;
    time: number | null;
  };

  type BikeRoute = {
    id: string;
    name: string;
    segments: TrackPoint[][];
    distanceKm: number;
    elevationGainM: number | null;
    durationSeconds: number | null;
  };

  const gpxFiles = import.meta.glob<string>("$lib/gpx/*.gpx", {
    query: "?raw",
    import: "default",
  });

  let mapElement: HTMLDivElement;
  let isLoading = true;
  let routes: BikeRoute[] = [];
  let fileErrors: string[] = [];
  let mapError = "";
  let totalDistanceKm: number | null = null;
  let totalElevationGainM: number | null = null;
  let totalDurationSeconds: number | null = null;

  const colors = [
    "#e4572e",
    "#2e86ab",
    "#7a5195",
    "#2a9d8f",
    "#d45087",
    "#8c6d31",
    "#3b7a57",
    "#c23b22",
  ];

  function descendants(
    element: Document | Element,
    localName: string,
  ): Element[] {
    return Array.from(element.getElementsByTagNameNS("*", localName));
  }

  function readPoint(element: Element): TrackPoint {
    const latText = element.getAttribute("lat");
    const lonText = element.getAttribute("lon");
    const lat = latText === null ? Number.NaN : Number(latText);
    const lon = lonText === null ? Number.NaN : Number(lonText);
    if (
      !Number.isFinite(lat) ||
      Math.abs(lat) > 90 ||
      !Number.isFinite(lon) ||
      Math.abs(lon) > 180
    ) {
      throw new Error("invalid track point coordinates");
    }

    const elevationText = descendants(element, "ele")[0]?.textContent?.trim();
    const elevation = elevationText ? Number(elevationText) : Number.NaN;
    const timeText = descendants(element, "time")[0]?.textContent?.trim();
    const time = timeText ? Date.parse(timeText) : Number.NaN;

    return {
      lat,
      lon,
      elevation: Number.isFinite(elevation) ? elevation : null,
      time: Number.isFinite(time) ? time : null,
    };
  }

  function distanceBetween(a: TrackPoint, b: TrackPoint): number {
    const radians = (degrees: number) => (degrees * Math.PI) / 180;
    const lat1 = radians(a.lat);
    const lat2 = radians(b.lat);
    const deltaLat = lat2 - lat1;
    const deltaLon = radians(b.lon - a.lon);
    const haversine =
      Math.sin(deltaLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;

    return (
      6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine))
    );
  }

  function calculateDistance(segments: TrackPoint[][]): number {
    return segments.reduce(
      (total, segment) =>
        total +
        segment.slice(1).reduce((segmentTotal, point, index) => {
          return segmentTotal + distanceBetween(segment[index], point);
        }, 0),
      0,
    );
  }

  function calculateElevationGain(segments: TrackPoint[][]): number | null {
    let hasElevation = false;
    const totalGain = segments.reduce((total, segment) => {
      const elevations = segment.flatMap((point) =>
        point.elevation === null ? [] : [point.elevation],
      );
      if (elevations.length < 2) return total;
      hasElevation = true;

      const windowSize = 5;
      const smoothed = elevations.map((_, index) => {
        const start = Math.max(0, index - Math.floor(windowSize / 2));
        const end = Math.min(
          elevations.length,
          index + Math.ceil(windowSize / 2),
        );
        const window = elevations.slice(start, end);
        return (
          window.reduce((sum, elevation) => sum + elevation, 0) / window.length
        );
      });

      let referenceElevation = smoothed[0];
      let segmentGain = 0;
      const noiseThresholdM = 3;

      for (const elevation of smoothed.slice(1)) {
        const change = elevation - referenceElevation;
        if (change >= noiseThresholdM) {
          segmentGain += change;
          referenceElevation = elevation;
        } else if (change <= -noiseThresholdM) {
          referenceElevation = elevation;
        }
      }

      return total + segmentGain;
    }, 0);

    return hasElevation ? totalGain : null;
  }

  function parseRoute(id: string, contents: string): BikeRoute {
    const document = new DOMParser().parseFromString(
      contents,
      "application/xml",
    );
    if (document.getElementsByTagName("parsererror").length > 0) {
      throw new Error("invalid GPX XML");
    }

    const name = descendants(document, "name")[0]?.textContent?.trim() || id;
    const trackSegments = Array.from(
      document.getElementsByTagNameNS("*", "trkseg"),
    );
    const segments = trackSegments.length
      ? trackSegments.map((segment) =>
          descendants(segment, "trkpt").map(readPoint),
        )
      : [descendants(document, "trkpt").map(readPoint)];

    const usableSegments = segments.filter((segment) => segment.length > 0);
    const points = usableSegments.flat();
    if (points.length < 2) {
      throw new Error("fewer than two track points");
    }

    const times = points.flatMap((point) =>
      point.time === null ? [] : [point.time],
    );
    const durationSeconds =
      times.length >= 2
        ? (times.reduce((latest, time) => Math.max(latest, time), -Infinity) -
            times.reduce(
              (earliest, time) => Math.min(earliest, time),
              Infinity,
            )) /
          1000
        : null;

    return {
      id,
      name,
      segments: usableSegments,
      distanceKm: calculateDistance(usableSegments),
      elevationGainM: calculateElevationGain(usableSegments),
      durationSeconds,
    };
  }

  function formatDuration(seconds: number | null): string {
    if (seconds === null) return "—";
    const minutes = Math.round(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return hours
      ? `${hours} h ${remainingMinutes} min`
      : `${remainingMinutes} min`;
  }

  function formatDistance(kilometers: number): string {
    return kilometers.toLocaleString("en-US", {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    });
  }

  function formatElevation(meters: number): string {
    return Math.round(meters).toLocaleString("en-US");
  }

  onMount(() => {
    let cancelled = false;
    let map: import("leaflet").Map | undefined;
    let startTimer: number | undefined;

    const initialize = async () => {
      const results = await Promise.all(
        Object.entries(gpxFiles).map(async ([path, loadFile]) => {
          const id =
            path
              .split("/")
              .pop()
              ?.replace(/\.gpx$/i, "") ?? path;
          try {
            return { route: parseRoute(id, await loadFile()) };
          } catch (error) {
            return {
              error: `${id}: ${error instanceof Error ? error.message : String(error)}`,
            };
          }
        }),
      );
      routes = results.flatMap((result) =>
        result.route ? [result.route] : [],
      );
      fileErrors = results.flatMap((result) =>
        result.error ? [result.error] : [],
      );

      totalDistanceKm = routes.length
        ? routes.reduce((total, route) => total + route.distanceKm, 0)
        : null;
      totalElevationGainM =
        routes.length && routes.every((route) => route.elevationGainM !== null)
          ? routes.reduce(
              (total, route) => total + (route.elevationGainM ?? 0),
              0,
            )
          : null;
      const timedRoutes = routes.filter(
        (route) => route.durationSeconds !== null,
      );
      totalDurationSeconds = timedRoutes.length
        ? timedRoutes.reduce(
            (total, route) => total + (route.durationSeconds ?? 0),
            0,
          )
        : null;

      const leaflet = await import("leaflet");
      if (cancelled) return;

      map = leaflet
        .map(mapElement, { scrollWheelZoom: false })
        .setView([46.6, 2.4], 6);
      const tileLayer = leaflet.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        },
      );
      const tilesLoaded = new Promise<boolean>((resolve) => {
        const timeout = window.setTimeout(() => resolve(false), 4500);
        tileLayer.once("load", () => {
          window.clearTimeout(timeout);
          resolve(true);
        });
      });
      tileLayer.addTo(map);

      const layers = routes.map((route, index) => {
        const segments = route.segments.map((segment) =>
          segment.map((point) => [point.lat, point.lon] as [number, number]),
        );
        return leaflet
          .polyline(segments, {
            color: colors[index % colors.length],
            weight: 4,
            opacity: 0.85,
          })
          .bindTooltip(
            `${route.name} · ${formatDistance(route.distanceKm)} km · ${formatDuration(route.durationSeconds)}`,
          )
          .addTo(map!);
      });

      if (layers.length) {
        const bounds = leaflet.featureGroup(layers).getBounds();
        if (bounds.isValid())
          map.fitBounds(bounds, { padding: [28, 28], maxZoom: 14 });
      }
      map.invalidateSize();
      const didTilesLoad = await tilesLoaded;
      if (cancelled) return;
      if (!didTilesLoad) {
        mapError =
          "Map tiles are taking too long to load. GPX routes are still available.";
      }
      isLoading = false;
    };

    const showLoadError = (error: unknown) => {
      mapError = `The map could not be loaded: ${error instanceof Error ? error.message : String(error)}`;
      isLoading = false;
    };

    const startLoading = () => {
      startTimer = window.setTimeout(() => {
        void initialize().catch(showLoadError);
      }, 0);
    };

    if (document.readyState === "complete") {
      startLoading();
    } else {
      window.addEventListener("load", startLoading, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", startLoading);
      if (startTimer !== undefined) window.clearTimeout(startTimer);
      map?.remove();
    };
  });
</script>

<div class="bikepacking-map-content">
  <div class="stats-grid" aria-label="Totals calculated from GPX files">
    <div class="stat-card">
      <span>Total distance</span>
      <strong
        >{totalDistanceKm === null
          ? "—"
          : `${formatDistance(totalDistanceKm)} km`}</strong
      >
    </div>
    <div class="stat-card">
      <span>Elevation gain</span>
      <strong
        >{totalElevationGainM === null
          ? "—"
          : `${formatElevation(totalElevationGainM)} m`}</strong
      >
    </div>
    <div class="stat-card">
      <span>Elapsed time</span><strong
        >{formatDuration(totalDurationSeconds)}</strong
      >
    </div>
  </div>

  <div class="map-frame">
    <div
      class="bike-map"
      bind:this={mapElement}
      role="application"
      aria-label="Map of GPX cycling routes in France"
    ></div>
  </div>

  <p class="map-note">
    {#if isLoading}
      Loading GPX routes…
    {:else}
      {routes.length} GPX files. Elevation gain is smoothed to reduce GPS altitude
      noise. Duration is elapsed time between the first and last recorded points.
      Start and end sections have been trimmed to protect privacy. Coded with AI
      help. Doesn't include commuting or other non-bikepacking rides.
    {/if}
  </p>

  {#if routes.length}
    <!-- svelte-ignore a11y-no-noninteractive-tabindex -->
    <div
      class="route-list-scroll"
      role="region"
      aria-label="GPX route legend"
      tabindex="0"
    >
      <ul class="route-list">
        {#each routes as route, index (route.id)}
          <li>
            <span
              class="route-color"
              style={`--route-color: ${colors[index % colors.length]}`}
            ></span>
            <span class="route-name">{route.name}</span>
            <span>{formatDistance(route.distanceKm)} km</span>
            <span
              >{route.elevationGainM === null
                ? "—"
                : `${formatElevation(route.elevationGainM)} m+`}</span
            >
            <span>{formatDuration(route.durationSeconds)}</span>
          </li>
        {/each}
      </ul>
    </div>
  {/if}

  {#if fileErrors.length}
    <p class="map-error" role="status">
      Some GPX files could not be read: {fileErrors.join("; ")}
    </p>
  {/if}
  {#if mapError}
    <p class="map-error" role="alert">{mapError}</p>
  {/if}
</div>

<style>
  .bikepacking-map-content {
    width: 100%;
    min-width: 0;
    margin-top: 1rem;
  }

  .stats-grid {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .stat-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.9rem;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.5rem;
    background: rgba(43, 43, 43, 0.137);
  }

  .stat-card span {
    color: oklch(var(--bc) / 0.65);
    font-size: 0.83rem;
  }

  .stat-card strong {
    font-size: 1.2rem;
  }

  .map-frame {
    margin-top: 1rem;
    overflow: hidden;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.5rem;
  }

  .bike-map {
    width: 100%;
    height: 420px;
    background: #e8edf0;
  }

  .map-note {
    margin: 0.65rem 0 0;
    color: oklch(var(--bc) / 0.65);
    font-size: 0.82rem;
  }

  .route-list {
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .route-list-scroll {
    height: 16rem;
    margin-top: 0.8rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0.65rem;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.5rem;
    scrollbar-gutter: stable;
  }

  .route-list li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) repeat(3, auto);
    align-items: center;
    gap: 0.75rem;
    font-size: 0.85rem;
  }

  .route-color {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 50%;
    background: var(--route-color);
  }

  .route-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .map-error {
    color: #b42318;
    font-size: 0.9rem;
  }

  @media (max-width: 700px) {
    .stats-grid {
      gap: 0.45rem;
    }

    .stat-card {
      padding: 0.65rem;
    }

    .stat-card strong {
      font-size: 1rem;
    }

    .bike-map {
      height: 340px;
    }

    .route-list li {
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 0.5rem;
    }

    .route-list li > :nth-child(4),
    .route-list li > :nth-child(5) {
      display: none;
    }
  }
</style>
