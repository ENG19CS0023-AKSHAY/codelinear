import { FunctionComponent } from "react";
import { Typography, Box, Button } from "@mui/material";
import FrameComponent3 from "./FrameComponent3";
import Logo from "./Logo";
import Component5 from "./Component5";
import styles from "./FrameComponent8.module.css";

export type FrameComponent8Type = {
  className?: string;
};

const FrameComponent8: FunctionComponent<FrameComponent8Type> = ({
  className = "",
}) => {
  return (
    <section className={[styles.studySpotlightParent, className].join(" ")}>
      <Box className={styles.studySpotlight}>
        <Typography
          className={styles.ourCaseStudies}
          variant="inherit"
          variantMapping={{ inherit: "h2" }}
          sx={{
            fontWeight: "400",
            lineHeight: "120%",
            letterSpacing: "-0.01em",
          }}
        >
          Our Case Studies
        </Typography>
      </Box>
      <Box className={styles.visualizationMatrix}>
        <Box className={styles.presentableRegion}>
          <FrameComponent3 property1="Frame 61" />
          <section className={styles.zoomerLogo}>
            <Box className={styles.caseContainer}>
              <Box className={styles.zoomLogoGrid}>
                <img
                  className={styles.socialMediaButtons}
                  alt=""
                  src="/Frame-264.svg"
                />
                <img
                  className={styles.socialMediaButtons}
                  loading="lazy"
                  alt=""
                  src="/Frame-264.svg"
                />
                <img
                  className={styles.socialMediaButtons}
                  alt=""
                  src="/Frame-264.svg"
                />
                <img
                  className={styles.socialMediaButtons}
                  loading="lazy"
                  alt=""
                  src="/Frame-264.svg"
                />
              </Box>
            </Box>
            <Box className={styles.articleSpotlight}>
              <Box className={styles.landingPostsParent}>
                <Box className={styles.landingPosts}>
                  <Box className={styles.gettingStartedParent}>
                    <div className={styles.gettingStarted}>getting started</div>
                    <Typography
                      className={styles.howWeHelp}
                      variant="inherit"
                      variantMapping={{ inherit: "h1" }}
                      sx={{
                        fontFamily: "Archivo",
                        fontWeight: "400",
                        fontSize: "2.688rem",
                        lineHeight: "120%",
                      }}
                    >
                      How we help brand reach out to more people
                    </Typography>
                    <Box className={styles.frameChild} />
                  </Box>
                  <Logo
                    name1="Zoomerr"
                    vector="/Vector1.svg"
                    sHELLS="Zoomerr"
                    logoGap="0.468rem"
                    sHELLSMargin="0"
                  />
                </Box>
                <Button
                  className={styles.frameItem}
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
          </section>
          <FrameComponent3
            frameSectionMarginLeft="-49.85rem"
            overlayPanePadding="1.393rem 0.625rem 1.568rem 1.312rem"
            property1="Frame 61"
          />
        </Box>
        <Box className={styles.callToActions}>
          <Box className={styles.coreFeaturesParent}>
            <Box className={styles.coreFeatures}>
              <img
                className={styles.locationStructureIcon}
                loading="lazy"
                alt=""
                src="/Location-Structure.svg"
              />
              <Box className={styles.quickActions}>
                <Box className={styles.circularDots} />
                <Box className={styles.solidBar} />
                <Box className={styles.circularDots} />
                <Box className={styles.circularDots} />
              </Box>
              <img
                className={styles.locationStructureIcon2}
                loading="lazy"
                alt=""
                src="/Location-Structure.svg"
              />
            </Box>
            <Box className={styles.bottomDetails}>
              <Component5 property1="Frame 61" />
            </Box>
          </Box>
        </Box>
      </Box>
    </section>
  );
};

export default FrameComponent8;
