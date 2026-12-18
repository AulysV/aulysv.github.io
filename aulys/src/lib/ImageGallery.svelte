<script lang="ts">
  import { onMount } from "svelte";
  import PhotoSwipeLightbox from "photoswipe/lightbox";
  import "photoswipe/style.css";

  type GalleryImage = {
    src: string;
    preview: string;
    caption: string;
    width: number;
    height: number;
  };

  export let images: GalleryImage[];
  export let showCaptions = true;

  let galleryElement: HTMLDivElement;

  onMount(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: galleryElement,
      children: "a",
      pswpModule: () => import("photoswipe"),
    });

    lightbox.on("uiRegister", () => {
      lightbox.pswp?.ui?.registerElement({
        name: "gallery-caption",
        order: 9,
        isButton: false,
        appendTo: "root",
        html: "",
        onInit: (element, pswp) => {
          const updateCaption = () => {
            const imageElement = pswp.currSlide?.data.element;
            element.textContent =
              imageElement instanceof HTMLElement
                ? (imageElement.dataset.pswpCaption ?? "")
                : "";
          };

          pswp.on("change", updateCaption);
        },
      });
    });

    lightbox.init();

    return () => lightbox.destroy();
  });
</script>

<div class="gallery-grid" bind:this={galleryElement}>
  {#each images as image}
    <a
      class="gallery-item"
      href={image.src}
      data-pswp-width={image.width}
      data-pswp-height={image.height}
      data-pswp-caption={showCaptions ? image.caption : undefined}
      aria-label={showCaptions ? `Open image: ${image.caption}` : "Open image"}
      target="_blank"
      rel="noreferrer"
    >
      <img
        src={image.preview}
        alt={image.caption}
        loading="lazy"
        decoding="async"
      />
      {#if showCaptions}
        <span class="gallery-item-caption">{image.caption}</span>
      {/if}
    </a>
  {/each}
</div>

<style>
  .gallery-grid {
    display: grid;
    grid-auto-rows: max-content;
    grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
    align-content: start;
    gap: 0.65rem;
    margin-top: 1rem;
  }

  .gallery-item {
    display: block;
    min-width: 0;
    overflow: hidden;
    border: 1px solid oklch(var(--bc) / 0.14);
    border-radius: 0.45rem;
    background: rgba(0, 0, 0, 0.14);
    color: inherit;
    text-decoration: none;
    transition:
      border-color 160ms ease,
      transform 160ms ease;
  }

  .gallery-item:hover,
  .gallery-item:focus-visible {
    transform: translateY(-2px);
    border-color: oklch(var(--p) / 0.65);
  }

  .gallery-item img {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }

  .gallery-item-caption {
    display: -webkit-box;
    min-height: 2.5rem;
    overflow: hidden;
    padding: 0.45rem;
    color: oklch(var(--bc) / 0.72);
    font-size: 0.72rem;
    line-height: 1.25;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  :global(.pswp__gallery-caption) {
    position: absolute;
    right: 0;
    bottom: 1rem;
    left: 0;
    padding: 0 4rem;
    color: #fff;
    font-size: 0.95rem;
    text-align: center;
    text-shadow: 0 1px 5px #000;
    pointer-events: none;
  }
</style>
