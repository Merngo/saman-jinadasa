import type { Project } from '@/content/site';

const drawings: Record<Project['drawing'], React.ReactNode> = {
  risk: (
    <>
      <path d="M40 150H440M40 190H440" />
      {[70, 160, 250, 340, 410].map((x) => <circle key={x} cx={x} cy={170} r={20} />)}
      <path d="M95 150v-52h60v52M215 150v-36h60v36M325 150v-68h60v68" />
      <circle className="hot-fill" cx={250} cy={170} r={20} />
      <path className="hot" d="M250 150V52h146" />
    </>
  ),
  schedule: (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} className="faint" d={`M${90 + i * 55} 36V204`} />)}
      {[60, 100, 140, 180].map((y) => <path key={y} d={`M40 ${y}h34`} />)}
      <rect x={90} y={48} width={110} height={24} /><rect x={255} y={48} width={82} height={24} />
      <rect x={145} y={88} width={82} height={24} /><rect x={310} y={88} width={110} height={24} />
      <rect x={90} y={128} width={55} height={24} /><rect className="hot-fill" x={200} y={128} width={82} height={24} /><rect x={365} y={128} width={55} height={24} />
      <rect x={172} y={168} width={138} height={24} />
    </>
  ),
  jobcard: (
    <>
      <path d="M52 44h106l26 26v128H52zM158 44v26h26" />
      <path className="faint" d="M72 92h90M72 114h90M72 136h60M72 158h78" />
      <path className="hot" d="M208 121h56M252 109l12 12-12 12" />
      <rect x={290} y={52} width={146} height={138} rx={8} />
      <path d="M290 78h146" /><path d="M308 102h12v12h-12zM308 128h12v12h-12zM308 154h12v12h-12z" />
      <path className="faint" d="M332 108h84M332 134h66M332 160h76" />
      <path className="hot" d="M310 108l3 4 7-9" />
    </>
  ),
  website: (
    <>
      <rect x={52} y={36} width={296} height={168} rx={8} /><path d="M52 62h296" />
      <path d="M76 90h124M76 108h92" /><path className="faint" d="M76 132h108M76 146h84" />
      <rect className="hot-fill" x={76} y={164} width={62} height={20} rx={3} />
      <rect x={236} y={88} width={88} height={96} />
      <rect className="mask" x={372} y={72} width={72} height={132} rx={10} /><path d="M386 96h40M386 108h28" /><rect x={386} y={122} width={44} height={36} /><rect className="hot-fill" x={386} y={172} width={44} height={14} rx={3} />
    </>
  ),
};

export function Drawing({ name }: { name: Project['drawing'] }) {
  return <svg className="drawing" viewBox="0 0 480 240" aria-hidden="true">{drawings[name]}</svg>;
}
