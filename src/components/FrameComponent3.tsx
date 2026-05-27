import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";
import Component2 from "./Component2";
import styles from "./FrameComponent3.module.css";

export type FrameComponent3Type = {
  className?: string;
  property1?: string;

  /** Style props */
  frameSectionMarginLeft?: CSSProperties["marginLeft"];
  overlayPanePadding?: CSSProperties["padding"];
};

const FrameComponent3: FunctionComponent<FrameComponent3Type> = ({
  className = "",
  frameSectionMarginLeft,
  overlayPanePadding,
  property1,
}) => {
  const frameSectionStyle: CSSProperties = useMemo(() => {
    return {
      marginLeft: frameSectionMarginLeft,
    };
  }, [frameSectionMarginLeft]);

  const overlayPaneStyle: CSSProperties = useMemo(() => {
    return {
      padding: overlayPanePadding,
    };
  }, [overlayPanePadding]);

  return (
    <section
      className={[styles.overlayPaneWrapper, className].join(" ")}
      style={frameSectionStyle}
    >
      <Box className={styles.overlayPane} style={overlayPaneStyle}>
        <Box className={styles.contentCategory}>
          <Box className={styles.accessLayout}>
            <Box className={styles.displaySurface}>
              <img className={styles.vectorIcon} alt="" src="/Frame-264.svg" />
              <img className={styles.vectorIcon} alt="" src="/Frame-264.svg" />
              <img className={styles.vectorIcon} alt="" src="/Frame-264.svg" />
              <img className={styles.vectorIcon} alt="" src="/Frame-264.svg" />
            </Box>
          </Box>
        </Box>
        <Box className={styles.landingSpace}>
          <Box className={styles.referenceCategory}>
            <Box className={styles.gettingStartedParent}>
              <div className={styles.gettingStarted}>getting started</div>
              <div className={styles.howWeHelp}>
                How we help brand reach out to more people
              </div>
              <Box className={styles.conceptualInstance} />
            </Box>
            <div className={styles.ourApiBanking}>
              Our API banking helps you to gain actionable insights, enable
              account aggregation, streamline customer onboarding, KYC, and
              payment initiation, offer predictive budgeting tools, and
              introduce enhanced credit scoring.
              <br />
              Our API banking helps you to gain actionable insights, enable
              account aggregation, streamline customer onboarding, KYC, and
              payment initiation, offer predictive budgeting tools, and
              introduce enhanced credit scoring.
            </div>
          </Box>
          <Component2 property1={property1} />
        </Box>
      </Box>
    </section>
  );
};

export default FrameComponent3;
