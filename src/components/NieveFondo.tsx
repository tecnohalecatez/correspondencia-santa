import type { CSSProperties } from "react";

interface ConfigCopo {
  id: number;
  izquierda: string;
  tamanoPx: number;
  duracionSeg: number;
  retrasoSeg: number;
  derivaPx: number;
  opacidad: number;
  yEstatico: string;
  soloEscritorio?: boolean;
}

const COPOS: readonly ConfigCopo[] = [
  { id: 1, izquierda: "2%", tamanoPx: 14, duracionSeg: 12, retrasoSeg: -1.5, derivaPx: 14, opacidad: 0.62, yEstatico: "12vh" },
  { id: 2, izquierda: "5%", tamanoPx: 18, duracionSeg: 16, retrasoSeg: -7.2, derivaPx: -18, opacidad: 0.48, yEstatico: "44vh", soloEscritorio: true },
  { id: 3, izquierda: "7%", tamanoPx: 11, duracionSeg: 10.5, retrasoSeg: -4.1, derivaPx: 12, opacidad: 0.58, yEstatico: "78vh" },
  { id: 4, izquierda: "10%", tamanoPx: 16, duracionSeg: 15, retrasoSeg: -11.4, derivaPx: -14, opacidad: 0.52, yEstatico: "26vh", soloEscritorio: true },
  { id: 5, izquierda: "13%", tamanoPx: 13, duracionSeg: 13.5, retrasoSeg: -2.8, derivaPx: 16, opacidad: 0.6, yEstatico: "62vh" },
  { id: 6, izquierda: "16%", tamanoPx: 20, duracionSeg: 18.5, retrasoSeg: -9.6, derivaPx: -20, opacidad: 0.44, yEstatico: "18vh", soloEscritorio: true },
  { id: 7, izquierda: "18%", tamanoPx: 12, duracionSeg: 11.5, retrasoSeg: -6.3, derivaPx: 12, opacidad: 0.62, yEstatico: "85vh" },
  { id: 8, izquierda: "21%", tamanoPx: 15, duracionSeg: 14.5, retrasoSeg: -13.1, derivaPx: -12, opacidad: 0.5, yEstatico: "38vh", soloEscritorio: true },
  { id: 9, izquierda: "24%", tamanoPx: 17, duracionSeg: 17, retrasoSeg: -3.4, derivaPx: 18, opacidad: 0.54, yEstatico: "52vh" },
  { id: 10, izquierda: "27%", tamanoPx: 11, duracionSeg: 11, retrasoSeg: -8.8, derivaPx: -10, opacidad: 0.58, yEstatico: "14vh", soloEscritorio: true },
  { id: 11, izquierda: "30%", tamanoPx: 14, duracionSeg: 13, retrasoSeg: -1.1, derivaPx: 14, opacidad: 0.6, yEstatico: "70vh" },
  { id: 12, izquierda: "32%", tamanoPx: 19, duracionSeg: 18, retrasoSeg: -14.7, derivaPx: -16, opacidad: 0.46, yEstatico: "30vh", soloEscritorio: true },
  { id: 13, izquierda: "35%", tamanoPx: 12, duracionSeg: 12, retrasoSeg: -5.9, derivaPx: 10, opacidad: 0.6, yEstatico: "90vh" },
  { id: 14, izquierda: "38%", tamanoPx: 16, duracionSeg: 15.5, retrasoSeg: -10.2, derivaPx: -14, opacidad: 0.5, yEstatico: "48vh", soloEscritorio: true },
  { id: 15, izquierda: "41%", tamanoPx: 13, duracionSeg: 12.5, retrasoSeg: -3.9, derivaPx: 15, opacidad: 0.58, yEstatico: "20vh" },
  { id: 16, izquierda: "44%", tamanoPx: 18, duracionSeg: 17.5, retrasoSeg: -12.6, derivaPx: -18, opacidad: 0.46, yEstatico: "66vh", soloEscritorio: true },
  { id: 17, izquierda: "47%", tamanoPx: 11, duracionSeg: 10.8, retrasoSeg: -7.5, derivaPx: 11, opacidad: 0.62, yEstatico: "8vh" },
  { id: 18, izquierda: "50%", tamanoPx: 15, duracionSeg: 14.8, retrasoSeg: -2.2, derivaPx: -14, opacidad: 0.52, yEstatico: "56vh", soloEscritorio: true },
  { id: 19, izquierda: "53%", tamanoPx: 14, duracionSeg: 13.8, retrasoSeg: -9.1, derivaPx: 16, opacidad: 0.58, yEstatico: "34vh" },
  { id: 20, izquierda: "56%", tamanoPx: 21, duracionSeg: 19, retrasoSeg: -15.3, derivaPx: -18, opacidad: 0.42, yEstatico: "76vh", soloEscritorio: true },
  { id: 21, izquierda: "58%", tamanoPx: 12, duracionSeg: 11.8, retrasoSeg: -4.7, derivaPx: 12, opacidad: 0.6, yEstatico: "16vh" },
  { id: 22, izquierda: "61%", tamanoPx: 16, duracionSeg: 16.2, retrasoSeg: -11.9, derivaPx: -15, opacidad: 0.48, yEstatico: "84vh", soloEscritorio: true },
  { id: 23, izquierda: "64%", tamanoPx: 13, duracionSeg: 13.2, retrasoSeg: -6.6, derivaPx: 14, opacidad: 0.58, yEstatico: "42vh" },
  { id: 24, izquierda: "67%", tamanoPx: 18, duracionSeg: 17.2, retrasoSeg: -1.8, derivaPx: -16, opacidad: 0.48, yEstatico: "24vh", soloEscritorio: true },
  { id: 25, izquierda: "70%", tamanoPx: 11, duracionSeg: 11.2, retrasoSeg: -8.3, derivaPx: 10, opacidad: 0.62, yEstatico: "64vh" },
  { id: 26, izquierda: "72%", tamanoPx: 15, duracionSeg: 15.2, retrasoSeg: -13.8, derivaPx: -14, opacidad: 0.5, yEstatico: "10vh", soloEscritorio: true },
  { id: 27, izquierda: "75%", tamanoPx: 14, duracionSeg: 14, retrasoSeg: -5.1, derivaPx: 16, opacidad: 0.58, yEstatico: "50vh" },
  { id: 28, izquierda: "78%", tamanoPx: 19, duracionSeg: 18.2, retrasoSeg: -10.7, derivaPx: -18, opacidad: 0.45, yEstatico: "88vh", soloEscritorio: true },
  { id: 29, izquierda: "80%", tamanoPx: 12, duracionSeg: 12.2, retrasoSeg: -2.6, derivaPx: 12, opacidad: 0.6, yEstatico: "28vh" },
  { id: 30, izquierda: "83%", tamanoPx: 16, duracionSeg: 15.8, retrasoSeg: -14.2, derivaPx: -14, opacidad: 0.5, yEstatico: "72vh", soloEscritorio: true },
  { id: 31, izquierda: "85%", tamanoPx: 13, duracionSeg: 13.4, retrasoSeg: -7.9, derivaPx: 14, opacidad: 0.58, yEstatico: "18vh" },
  { id: 32, izquierda: "88%", tamanoPx: 17, duracionSeg: 16.8, retrasoSeg: -3.7, derivaPx: -16, opacidad: 0.48, yEstatico: "58vh", soloEscritorio: true },
  { id: 33, izquierda: "90%", tamanoPx: 11, duracionSeg: 10.9, retrasoSeg: -9.4, derivaPx: 10, opacidad: 0.62, yEstatico: "40vh" },
  { id: 34, izquierda: "92%", tamanoPx: 15, duracionSeg: 14.9, retrasoSeg: -12.1, derivaPx: -12, opacidad: 0.52, yEstatico: "82vh", soloEscritorio: true },
  { id: 35, izquierda: "94%", tamanoPx: 13, duracionSeg: 12.8, retrasoSeg: -4.4, derivaPx: 12, opacidad: 0.6, yEstatico: "15vh" },
  { id: 36, izquierda: "96%", tamanoPx: 18, duracionSeg: 17.6, retrasoSeg: -16.1, derivaPx: -15, opacidad: 0.46, yEstatico: "68vh", soloEscritorio: true },
  { id: 37, izquierda: "98%", tamanoPx: 12, duracionSeg: 11.6, retrasoSeg: -6.1, derivaPx: -10, opacidad: 0.6, yEstatico: "46vh" },
  { id: 38, izquierda: "12%", tamanoPx: 15, duracionSeg: 15.4, retrasoSeg: -14.9, derivaPx: 14, opacidad: 0.5, yEstatico: "92vh", soloEscritorio: true },
  { id: 39, izquierda: "29%", tamanoPx: 12, duracionSeg: 12.6, retrasoSeg: -10.5, derivaPx: -12, opacidad: 0.56, yEstatico: "6vh" },
  { id: 40, izquierda: "46%", tamanoPx: 14, duracionSeg: 14.2, retrasoSeg: -8.1, derivaPx: 14, opacidad: 0.54, yEstatico: "74vh", soloEscritorio: true },
  { id: 41, izquierda: "63%", tamanoPx: 15, duracionSeg: 15.1, retrasoSeg: -12.9, derivaPx: -14, opacidad: 0.52, yEstatico: "32vh" },
  { id: 42, izquierda: "86%", tamanoPx: 14, duracionSeg: 13.9, retrasoSeg: -0.9, derivaPx: 12, opacidad: 0.58, yEstatico: "94vh", soloEscritorio: true },
];

type EstiloCopo = CSSProperties & {
  "--duracion": string;
  "--retraso": string;
  "--deriva-x": string;
  "--opacidad-copo": string;
  "--y-estatico": string;
};

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS.map((copo) => {
        const estilo: EstiloCopo = {
          left: copo.izquierda,
          top: 0,
          width: `${copo.tamanoPx}px`,
          height: `${copo.tamanoPx}px`,
          "--duracion": `${copo.duracionSeg}s`,
          "--retraso": `${copo.retrasoSeg}s`,
          "--deriva-x": `${copo.derivaPx}px`,
          "--opacidad-copo": `${copo.opacidad}`,
          "--y-estatico": copo.yEstatico,
        };

        return (
          <svg
            key={copo.id}
            viewBox="0 0 24 24"
            fill="none"
            style={estilo}
            className={`copo-nieve-animado absolute text-[#6b9ec2] ${
              copo.soloEscritorio ? "hidden sm:block" : "block"
            }`}
          >
            <path
              d="M12 2v20M4.5 6.8l15 10.4M19.5 6.8l-15 10.4M9.5 4.2 12 6.8l2.5-2.6M9.5 19.8 12 17.2l2.5 2.6"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </div>
  );
}
