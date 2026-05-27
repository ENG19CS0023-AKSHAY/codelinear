import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import MaskGroup from "./MaskGroup";
import styles from "./CircularIcon.module.css";

export type CircularIconType = {
  className?: string;
};

const CircularIcon: FunctionComponent<CircularIconType> = ({
  className = "",
}) => {
  return (
    <footer className={[styles.circularIcon, className].join(" ")}>
      <Box className={styles.maskDetails} />
      <Box className={styles.networkPanel}>
        <MaskGroup property1="Default" />
        <Box className={styles.contentAddress}>
          <Box className={styles.contentDetail}>
            <Box className={styles.innerInfo}>
              <div className={styles.london}>London</div>
              <div className={styles.linktiaInfosystemsLtd}>
                Linktia Infosystems Ltd – CB7,
                <br />
                26 Main Road Sundridge,TN14 6EP, England, United Kingdom.
              </div>
            </Box>
            <Box className={styles.innerInfo}>
              <div className={styles.london}>Solutions</div>
              <Box className={styles.servicesColumn}>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="#cb7"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Core Banking CB7</div>
                  <img
                    className={styles.addressLocationsIcon}
                    loading="lazy"
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="#n7"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Digital Banking N7</div>
                  <img
                    className={styles.addressLocationsIcon}
                    loading="lazy"
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="#solutions"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Open Banking</div>
                  <img
                    className={styles.addressLocationsIcon}
                    loading="lazy"
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems4}
                  component="a"
                  href="#solutions"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>
                    Loan Origination System
                  </div>
                  <img
                    className={styles.addressLocationsIcon}
                    loading="lazy"
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems4}
                  component="a"
                  href="#solutions"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>
                    Loan Management System
                  </div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems4}
                  component="a"
                  href="#n7"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>
                    Digital Transformation
                  </div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
              </Box>
            </Box>
          </Box>
          <Box className={styles.informationFooter}>
            <Box className={styles.innerInfo}>
              <div className={styles.london}>Dubai</div>
              <div className={styles.linktiaInfosystemsLtd}>
                Linktia Infosystems Ltd – CB7,Jumeirah Business, Center 5
                Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates
              </div>
            </Box>
            <Box className={styles.innerInfo}>
              <div className={styles.london}>N7</div>
              <Box className={styles.servicesColumn}>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="#contact"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>About Us</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="#solutions"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Solutions</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="#contact"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Contact</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.personalBanner}
                  component="a"
                  href="#contact"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Company</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.personalBanner}
                  component="a"
                  href="#contact"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Careers</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.personalBanner}
                  component="a"
                  href="#insights"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Insights</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.personalBanner}
                  component="a"
                  href="#contact"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>Core Team</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
              </Box>
              <Box
                className={styles.personalBanner}
                component="a"
                href="#contact"
                sx={{ textDecoration: "none", cursor: "pointer" }}
              >
                <div className={styles.openBanking}>Brand Center</div>
                <img
                  className={styles.addressLocationsIcon}
                  alt=""
                  src="/3.svg"
                />
              </Box>
            </Box>
          </Box>
          <Box className={styles.brandInfo}>
            <Box className={styles.innerInfo}>
              <div className={styles.london}>
                London
                <span className={styles.n7Badge}>N7</span>
              </div>
              <div className={styles.linktiaInfosystemsLtd3}>
                Linktia Infosystems Ltd – CB7,Nirmal, Anand Nagar, Suncity Road,
                Pune, Maharashtra, 411041, India
              </div>
            </Box>
            <Box className={styles.innerInfo}>
              <div className={styles.london}>Our Socials</div>
              <Box className={styles.servicesColumn}>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>LinkedIn</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
                <Box
                  className={styles.categorizationItems}
                  component="a"
                  href="https://www.x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ textDecoration: "none", cursor: "pointer" }}
                >
                  <div className={styles.openBanking}>X</div>
                  <img
                    className={styles.addressLocationsIcon}
                    alt=""
                    src="/3.svg"
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box className={styles.disclaimerMarks}>
        <div className={styles.copyright2022}>
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as
          Commercial Brand] — [Registered under the Companies Act 2006 in
          England and Wales | Number of Incorporation 13100992]
        </div>
      </Box>
    </footer>
  );
};

export default CircularIcon;
