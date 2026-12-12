import { FiArrowUpRight, FiBook, FiLock, FiStar } from "react-icons/fi";
import { RespositoryData } from "types/typed_data";

export default function GithubProject({ data }: { data: RespositoryData }) {
  const Icon = data.isPrivate ? FiLock : FiBook;
  return <a className="repo-glass" href={data.url}>
    <div className="repo-title"><Icon aria-hidden="true" /><h3>{data.nameWithOwner}</h3><FiArrowUpRight aria-hidden="true" /></div>
    <p>{data.description}</p>
    <div className="repo-meta">
      {data.primaryLanguage && <span><i style={{ background: data.primaryLanguage.color }} />{data.primaryLanguage.name}</span>}
      <span><FiStar aria-hidden="true" />{data.stargazerCount} stars</span>
      {data.licenseInfo && <span>{data.licenseInfo.nickname || data.licenseInfo.name}</span>}
    </div>
  </a>;
}
