import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Typography, Box } from "@mui/material";
import styles from "./Logo.module.css";

export type LogoType = {
  className?: string;
  vector?: string;
  sHELLS?: string;

  /** Variant props */
  name1?: string;

  /** Style props */
  logoGap?: CSSProperties["gap"];
  sHELLSMargin?: CSSProperties["margin"];
};

const Logo: FunctionComponent<LogoType> = ({
  className = "",
  name1 = "Header-Logo",
  vector,
  sHELLS,
  logoGap,
  sHELLSMargin,
}) => {
  const logoStyle: CSSProperties = useMemo(() => {
    return {
      gap: logoGap,
    };
  }, [logoGap]);

  const sHELLSStyle: CSSProperties = useMemo(() => {
    return {
      margin: sHELLSMargin,
    };
  }, [sHELLSMargin]);

  return (
    <Box
      className={[styles.root, className].join(" ")}
      data-name={name1}
      style={logoStyle}
    >
      <img className={styles.vectorIcon} alt="" src={vector} />
      <Typography
        className={styles.shells}
        variant="inherit"
        variantMapping={{ inherit: "b" }}
        sx={{ lineHeight: "110%", fontWeight: "700" }}
        style={sHELLSStyle}
      >
        {sHELLS}
      </Typography>
    </Box>
  );
};

export default Logo;
