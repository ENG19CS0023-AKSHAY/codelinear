import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Typography, Box } from "@mui/material";
import styles from "./FrameComponent2.module.css";

export type FrameComponent2Type = {
  className?: string;
  n7?: string;

  /** Style props */
  frameBoxMarginLeft?: CSSProperties["marginLeft"];
};

const FrameComponent2: FunctionComponent<FrameComponent2Type> = ({
  className = "",
  n7,
  frameBoxMarginLeft,
}) => {
  const frameBox4Style: CSSProperties = useMemo(() => {
    return {
      marginLeft: frameBoxMarginLeft,
    };
  }, [frameBoxMarginLeft]);

  return (
    <Box
      className={[styles.vectorParent, className].join(" ")}
      style={frameBox4Style}
    >
      <img
        className={styles.vectorIcon}
        loading="lazy"
        alt=""
        src="/Vector3.svg"
      />
      <Typography
        className={styles.n7}
        variant="inherit"
        variantMapping={{ inherit: "h2" }}
        sx={{ fontWeight: "500", lineHeight: "120%" }}
      >
        {n7}
      </Typography>
      <img
        className={styles.vectorIcon}
        loading="lazy"
        alt=""
        src="/Vector3.svg"
      />
      <Typography
        className={styles.say}
        variant="inherit"
        variantMapping={{ inherit: "h2" }}
        sx={{ fontWeight: "600", lineHeight: "120%" }}
      >
        Say
      </Typography>
      <img
        className={styles.httpslottiefilescomanimatIcon}
        loading="lazy"
        alt=""
        src="/https-lottiefiles-com-animations-hand-wave-animation-Y3i4NmO8TS@2x.png"
      />
      <Typography
        className={styles.say}
        variant="inherit"
        variantMapping={{ inherit: "h2" }}
        sx={{ fontWeight: "600", lineHeight: "120%" }}
      >
        to the new way of banking
      </Typography>
    </Box>
  );
};

export default FrameComponent2;
