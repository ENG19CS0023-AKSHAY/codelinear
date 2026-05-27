import { FunctionComponent } from "react";
import { Box, Typography, Button } from "@mui/material";
import Component1 from "./Component1";
import styles from "./CoreFunctionality.module.css";

export type CoreFunctionalityType = {
  className?: string;
};

const CoreFunctionality: FunctionComponent<CoreFunctionalityType> = ({
  className = "",
}) => {
  return (
    <section className={[styles.coreFunctionality, className].join(" ")}>
      <Box className={styles.graphicLayer} />
      <section className={styles.highlightField}>
        <Box className={styles.getYourselfUpToSpeedOnAlParent}>
          <Typography
            className={styles.getYourselfUpToSpeed}
            variant="inherit"
            variantMapping={{ inherit: "h1" }}
            sx={{
              fontWeight: "400",
              lineHeight: "120%",
              letterSpacing: "-0.01em",
            }}
          >
            Get yourself up-to-speed on all the things happening in fintech
          </Typography>
          <Button
            className={styles.frameChild}
            disableElevation
            variant="outlined"
            sx={{
              color: "#e9f4f9",
              fontSize: "15",
              borderColor: "#e9f4f9",
              borderRadius: "10px",
              "&:hover": { borderColor: "#e9f4f9" },
            }}
          >
            Insights
          </Button>
        </Box>
        <Box className={styles.digitalFlow}>
          <Box className={styles.articleCluster}>
            <Box className={styles.contentGrid}>
              <img
                className={styles.visualResourceIcon}
                loading="lazy"
                alt=""
                src="/Frame-264.svg"
              />
              <img
                className={styles.visualResourceIcon}
                loading="lazy"
                alt=""
                src="/Frame-264.svg"
              />
              <img
                className={styles.visualResourceIcon}
                loading="lazy"
                alt=""
                src="/Frame-264.svg"
              />
              <img
                className={styles.visualResourceIcon}
                loading="lazy"
                alt=""
                src="/Frame-264.svg"
              />
            </Box>
          </Box>
          <Box className={styles.articleSpotlightWrapper}>
            <Box className={styles.articleSpotlight}>
              <Box className={styles.visualHolder}>
                <div className={styles.gettingStarted}>getting started</div>
                <Typography
                  className={styles.howToTransition}
                  variant="inherit"
                  variantMapping={{ inherit: "h2" }}
                  sx={{
                    fontWeight: "400",
                    fontSize: "1.688rem",
                    lineHeight: "120%",
                  }}
                >
                  How to transition from a traditional to a digital bank
                </Typography>
                <Box className={styles.leadershipReference}>
                  <div className={styles.davidGrohl}>David Grohl</div>
                  <div className={styles.davidGrohl}>17/08/24</div>
                </Box>
              </Box>
              <Button
                className={styles.articleSpotlightChild}
                disableElevation
                variant="outlined"
                sx={{
                  color: "rgba(233, 244, 249, 0.5)",
                  fontSize: "12",
                  borderColor: "rgba(233, 244, 249, 0.5)",
                  borderRadius: "10px",
                  "&:hover": { borderColor: "rgba(233, 244, 249, 0.5)" },
                  width: 287,
                  height: 36,
                }}
              >
                read more
              </Button>
            </Box>
          </Box>
        </Box>
      </section>
      <section className={styles.engagingStories}>
        <Box className={styles.instructionalLayoutParent}>
          <Box className={styles.instructionalLayout}>
            <Box className={styles.instructionalLayoutInner}>
              <Box className={styles.gettingStartedParent}>
                <div className={styles.gettingStarted}>getting started</div>
                <Typography
                  className={styles.howToTransition2}
                  variant="inherit"
                  variantMapping={{ inherit: "h2" }}
                  sx={{
                    fontWeight: "400",
                    fontSize: "1.688rem",
                    lineHeight: "120%",
                  }}
                >
                  How to transition from a traditional to a digital bank
                </Typography>
                <Box className={styles.leadershipReference}>
                  <div className={styles.davidGrohl}>David Grohl</div>
                  <div className={styles.davidGrohl}>17/08/24</div>
                </Box>
              </Box>
            </Box>
            <Button
              className={styles.instructionalLayoutChild}
              disableElevation
              variant="outlined"
              sx={{
                color: "rgba(233, 244, 249, 0.5)",
                fontSize: "12",
                borderColor: "rgba(233, 244, 249, 0.5)",
                borderRadius: "10px",
                "&:hover": { borderColor: "rgba(233, 244, 249, 0.5)" },
              }}
            >
              read more
            </Button>
          </Box>
          <Box className={styles.instructionalLayout}>
            <Box className={styles.instructionalLayoutInner}>
              <Box className={styles.gettingStartedParent}>
                <div className={styles.gettingStarted}>getting started</div>
                <Typography
                  className={styles.howToTransition2}
                  variant="inherit"
                  variantMapping={{ inherit: "h2" }}
                  sx={{
                    fontWeight: "400",
                    fontSize: "1.688rem",
                    lineHeight: "120%",
                  }}
                >
                  How to transition from a traditional to a digital bank
                </Typography>
                <Box className={styles.leadershipReference}>
                  <div className={styles.davidGrohl}>David Grohl</div>
                  <div className={styles.davidGrohl}>17/08/24</div>
                </Box>
              </Box>
            </Box>
            <Button
              className={styles.instructionalLayoutChild}
              disableElevation
              variant="outlined"
              sx={{
                color: "rgba(233, 244, 249, 0.5)",
                fontSize: "12",
                borderColor: "rgba(233, 244, 249, 0.5)",
                borderRadius: "10px",
                "&:hover": { borderColor: "rgba(233, 244, 249, 0.5)" },
              }}
            >
              read more
            </Button>
          </Box>
        </Box>
        <Component1 property1="Frame 61" />
      </section>
    </section>
  );
};

export default CoreFunctionality;
