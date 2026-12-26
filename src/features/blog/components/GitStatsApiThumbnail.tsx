import { GithubIcon } from "@/components/shared/icons/github"

/** GitStats on the GitHub API: the share of a contributor is counted under GitHub's mark. */
export function GitStatsApiThumbnail() {
  return (
    <g className="git-stats-api-thumbnail">
      <g className="mark">
        <GithubIcon x="8" y="0" width="28" height="28" className="github" />
      </g>
      <path d="M4 38.5H40" className="trace-ink" strokeWidth="7.5" />
      <path d="M4 38.5H27" pathLength="1" className="share trace-accent" strokeWidth="7.5" />
    </g>
  )
}
