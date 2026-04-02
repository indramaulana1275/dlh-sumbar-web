import styles from './RootAnimation.module.css';

export default function RootAnimation() {
  
  // Kita simpan SVG-nya dalam variabel agar kodenya rapi dan tidak perlu copy-paste panjang
  const GrassContent = (
    <svg 
      viewBox="0 0 400 500" 
      preserveAspectRatio="xMidYMax meet" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="grassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
      </defs>

      {/* LAYER 1: BELAKANG */}
      <g className={styles.colorDark}>
         <path className={`${styles.grassBase} ${styles.swayHeavy} ${styles.delay1}`} d="M0,500 C10,400 60,300 40,150 C30,100 0,80 10,50 C30,100 80,300 60,500 Z" />
         <path className={`${styles.grassBase} ${styles.swayHeavy} ${styles.delay2}`} d="M100,500 C120,400 160,300 180,180 C190,140 160,100 170,80 C190,150 200,400 150,500 Z" />
      </g>

      {/* LAYER 2: PARTIKEL */}
      <circle cx="50" cy="400" r="4" className={`${styles.particle} ${styles.animFloatSlow}`} />
      <circle cx="120" cy="450" r="3" className={`${styles.particle} ${styles.animFloatFast}`} />
      <circle cx="200" cy="420" r="5" className={`${styles.particle} ${styles.animFloatMedium}`} />

      {/* LAYER 3: TENGAH */}
      <g className={styles.colorMid}>
         <path className={`${styles.grassBase} ${styles.swayMedium} ${styles.delay2}`} d="M40,500 Q50,300 80,200 Q90,180 85,150 Q70,250 60,500 Z" />
         <path className={`${styles.grassBase} ${styles.swayMedium} ${styles.delay3}`} d="M180,500 Q190,350 220,250 Q230,220 225,180 Q210,300 200,500 Z" />
         <path className={`${styles.grassBase} ${styles.swayMedium} ${styles.delay1}`} d="M-20,500 Q0,350 30,250 Q40,200 35,180 Q20,300 10,500 Z" />
      </g>

      {/* LAYER 4: DEPAN */}
      <g className={styles.colorLight}>
         <path className={`${styles.grassBase} ${styles.swayLight} ${styles.delay1}`} d="M20,500 Q25,400 10,300 Q20,400 30,500 Z" />
         <path className={`${styles.grassBase} ${styles.swayLight} ${styles.delay2}`} d="M90,500 Q95,400 110,320 Q100,400 105,500 Z" />
         <path className={`${styles.grassBase} ${styles.swayLight} ${styles.delay3}`} d="M150,500 Q155,420 170,350 Q160,420 165,500 Z" />
         <path className={`${styles.grassBase} ${styles.swayLight} ${styles.delay1}`} d="M250,500 Q240,400 280,300 Q260,400 270,500 Z" />
      </g>
    </svg>
  );

  return (
    <>
      {/* SISI KIRI */}
      <div className={`${styles.containerBase} ${styles.positionLeft}`}>
        {GrassContent}
      </div>

      {/* SISI KANAN (Otomatis terbalik karena CSS transform: scaleX(-1)) */}
      <div className={`${styles.containerBase} ${styles.positionRight}`}>
        {GrassContent}
      </div>
    </>
  );
}