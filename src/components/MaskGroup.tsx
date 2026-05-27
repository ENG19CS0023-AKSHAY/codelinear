import { FunctionComponent, type CSSProperties } from "react";
import { Box } from "@mui/material";
import styles from "./MaskGroup.module.css";

export type MaskGroupType = {
  className?: string;

  /** Variant props */
  property1?: string;
};

const MaskGroup: FunctionComponent<MaskGroupType> = ({
  className = "",
  property1 = "Default",
}) => {
  return (
    <Box
      className={[styles.maskGroup, className].join(" ")}
      data-property1={property1}
    >
      <Box className={styles.maskGroupChild} />
      <Box className={styles.iconBottom} />
      <Box className={styles.bottomLayer} />
    </Box>
  );
};

export default MaskGroup;
