import { FunctionComponent, type CSSProperties } from "react";
import { Box } from "@mui/material";
import FrameComponent2 from "./FrameComponent2";
import styles from "./FrameComponent4.module.css";

export type FrameComponent4Type = {
  className?: string;

  /** Variant props */
  property1?: string;
};

const FrameComponent4: FunctionComponent<FrameComponent4Type> = ({
  className = "",
  property1 = "Default",
}) => {
  return (
    <section
      className={[styles.frameWrapper, className].join(" ")}
      data-property1={property1}
    >
      <Box className={styles.frameParent}>
        <FrameComponent2 n7="N7" />
        <FrameComponent2 n7="CB7" frameBoxMarginLeft="unset" />
        <FrameComponent2 n7="N7" />
        <FrameComponent2 n7="CB7" frameBoxMarginLeft="unset" />
        <FrameComponent2 n7="N7" />
        <FrameComponent2 n7="CB7" frameBoxMarginLeft="unset" />
      </Box>
    </section>
  );
};

export default FrameComponent4;
