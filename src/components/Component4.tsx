import { FunctionComponent, type CSSProperties } from "react";
import { Box } from "@mui/material";
import styles from "./Component4.module.css";

export type Component4Type = {
  className?: string;

  /** Variant props */
  property1?: string;
};

const Component4: FunctionComponent<Component4Type> = ({
  className = "",
  property1 = "Frame 61",
}) => {
  return (
    <Box
      className={[styles.component4, className].join(" ")}
      data-property1={property1}
    >
      <Box className={styles.learnMoreParent}>
        <div className={styles.learnMore}>learn more</div>
        <img className={styles.boxIcon} alt="" src="/Box.svg" />
      </Box>
      <Box className={styles.component4Child} />
    </Box>
  );
};

export default Component4;
