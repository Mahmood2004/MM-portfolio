// The four places that goods pass through, in the colours of the layers.
const INK = "#12161c";
const API = "#c9d6fb";
const DATA = "#bfe2cd";
const AI = "#f6de86";

function Drawing({ label, children }) {
  return (
    <svg
      viewBox="0 0 270 243"
      role="img"
      aria-label={label}
      fill="none"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
    </svg>
  );
}

/** A stem with three pairs of leaves, the larger leaf on the right, the left and the right. */
function Plant({ x, height }) {
  return (
    <>
      <path d={`M${x} 240V${240 - height}`} />
      {[0.35, 0.62, 0.88].map((share, i) => {
        const side = i % 2 ? -1 : 1;
        const start = `M${x} ${240 - share * height}`;
        return (
          <g key={share} fill={DATA}>
            <path
              d={`${start}q${22 * side} -2 ${26 * side} -20q${-22 * side} -2 ${-26 * side} 20z`}
            />
            <path
              d={`${start}q${-20 * side} -2 ${-22 * side} -17q${19 * side} -1 ${22 * side} 17z`}
            />
          </g>
        );
      })}
    </>
  );
}

const Fruit = ({ x, y }) => <circle cx={x} cy={y} r="9" fill={AI} />;

const Jar = ({ x, y }) => (
  <>
    <rect x={x} y={y} width="17" height="23" rx="3" fill={AI} />
    <path d={`M${x + 3} ${y - 5}h11`} />
  </>
);

const Box = ({ x, y, width, height, fill }) => (
  <>
    <rect x={x} y={y} width={width} height={height} fill={fill} />
    <path d={`M${x} ${y + height / 2}h${width}`} />
  </>
);

export function ProducerDrawing() {
  return (
    <Drawing label="Crops growing beside a full basket">
      <Plant x={34} height={112} />
      <Plant x={88} height={140} />
      <Plant x={142} height={118} />
      <Fruit x={203} y={196} />
      <Fruit x={222} y={190} />
      <Fruit x={241} y={196} />
      <Fruit x={213} y={182} />
      <Fruit x={232} y={180} />
      <path fill="#fff" d="M186 200h72l-9 40h-54z" />
      <path d="M190 214h64M193 227h58" />
    </Drawing>
  );
}

export function FacilityDrawing() {
  return (
    <Drawing label="A building cut open, with goods moving along a line">
      <path fill="#fff" d="M20 240V104l58-40v40l58-40v40l58-40v40l58-40v176z" />
      <path fill={INK} stroke="none" d="M12 240V98h10v142zM250 240V62h10v178z" />
      <path d="M20 104l58-40v40l58-40v40l58-40v40l58-40" />
      <path fill={DATA} d="M44 128h58l-18 34h-22z" />
      <path d="M73 162v16" />
      <rect x="38" y="190" width="196" height="14" rx="7" fill="#fff" />
      <circle cx="50" cy="197" r="2" fill={INK} />
      <circle cx="222" cy="197" r="2" fill={INK} />
      <path d="M58 204v36M214 204v36" />
      <Fruit x={73} y={181} />
      <Jar x={116} y={167} />
      <Jar x={146} y={167} />
      <Jar x={176} y={167} />
      <Jar x={206} y={167} />
      <rect x="122" y="120" width="66" height="22" fill={API} />
      <path d="M138 142v10M172 142v10" />
    </Drawing>
  );
}

export function LocalPointDrawing() {
  return (
    <Drawing label="A small shop cut open, with goods on its shelves">
      <path fill="#fff" d="M22 92h226v148H22z" />
      <path fill={INK} stroke="none" d="M12 82h246v12H12zM14 94h10v146H14zM246 94h10v62h-10z" />
      <path d="M40 134h122M40 178h122" />
      <Jar x={46} y={109} />
      <Jar x={72} y={109} />
      <Jar x={98} y={109} />
      <Box x={126} y={110} width={32} height={22} fill={API} />
      <Box x={46} y={150} width={38} height={26} fill={DATA} />
      <Box x={92} y={150} width={30} height={26} fill="#fff" />
      <Jar x={134} y={153} />
      <path fill={API} d="M40 198h140v42H40z" />
      <path d="M62 198v42M40 218h140" />
      <rect x="98" y="182" width="30" height="16" fill="#fff" />
      <path d="M206 240V152h40" />
    </Drawing>
  );
}

export function VendorDrawing() {
  return (
    <Drawing label="A market stall with goods on its table">
      <path d="M44 240V94M226 240V94" />
      <path fill="#fff" d="M24 94 46 48h178l22 46z" />
      <path fill={API} d="M24 94 46 48h35.6L68.4 94a22.2 15 0 0 1-44.4 0z" />
      <path fill="#fff" d="M68.4 94 81.6 48h35.6L112.8 94a22.2 15 0 0 1-44.4 0z" />
      <path fill={API} d="M112.8 94 117.2 48h35.6L157.2 94a22.2 15 0 0 1-44.4 0z" />
      <path fill="#fff" d="M157.2 94 152.8 48h35.6L201.6 94a22.2 15 0 0 1-44.4 0z" />
      <path fill={API} d="M201.6 94 188.4 48h35.6L246 94a22.2 15 0 0 1-44.4 0z" />
      <path fill="#fff" d="M30 168h210v14H30z" />
      <path d="M52 182v58M218 182v58" />
      <Jar x={56} y={144} />
      <Jar x={82} y={144} />
      <Jar x={108} y={144} />
      <Box x={136} y={142} width={36} height={26} fill={DATA} />
      <Fruit x={188} y={158} />
      <Fruit x={207} y={158} />
      <Fruit x={197} y={143} />
      <Box x={84} y={206} width={52} height={34} fill="#fff" />
      <Box x={144} y={212} width={44} height={28} fill={API} />
    </Drawing>
  );
}
