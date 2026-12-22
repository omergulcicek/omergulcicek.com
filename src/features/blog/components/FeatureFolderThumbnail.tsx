/** One folder, split into features. */
export function FeatureFolderThumbnail() {
  return (
    <g className="feature-folder-thumbnail">
      <path d="M0 9A4 4 0 0 1 4 5H15L19.5 10H40A4 4 0 0 1 44 14V20H0Z" className="tone-second" />
      <rect y="13" width="44" height="28" rx="4" className="tone-accent" />
      <rect x="4.5" y="18.5" width="10.6" height="17.5" rx="2.6" className="tint-1" />
      <rect x="16.7" y="18.5" width="10.6" height="17.5" rx="2.6" className="tint-2" />
      <rect x="28.9" y="18.5" width="10.6" height="17.5" rx="2.6" className="tint-3" />
    </g>
  )
}
