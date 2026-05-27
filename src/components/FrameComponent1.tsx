import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box, Typography } from "@mui/material";
import Component3 from "./Component3";
import styles from "./FrameComponent1.module.css";

export type FrameComponent1Type = {
  className?: string;
  frame26?: string;
  loanOriginationSystem?: string;
  property1?: string;

  /** Style props */
  frameBoxPadding?: CSSProperties["padding"];
};

const FrameComponent1: FunctionComponent<FrameComponent1Type> = ({
  className = "",
  frame26,
  loanOriginationSystem,
  frameBoxPadding,
  property1,
}) => {
  const frameBox3Style: CSSProperties = useMemo(() => {
    return {
      padding: frameBoxPadding,
    };
  }, [frameBoxPadding]);

  return (
    <Box className={[styles.frameParent, className].join(" ")}>
      <Box className={styles.frameGroup} style={frameBox3Style}>
        <img
          className={styles.frameChild}
          loading="lazy"
          alt=""
          src={frame26}
        />
        <div className={styles.nbfc}>NBFC</div>
      </Box>
      <Box className={styles.loanOriginationSystemParent}>
        <Typography
          className={styles.loanOriginationSystem}
          variant="inherit"
          variantMapping={{ inherit: "h3" }}
          sx={{ fontWeight: "400", lineHeight: "120%" }}
        >
          {loanOriginationSystem}
        </Typography>
        <div
          className={styles.n7BringsFull}
        >{`N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients `}</div>
      </Box>
      <Component3 property1={property1} />
    </Box>
  );
};

export default FrameComponent1;
