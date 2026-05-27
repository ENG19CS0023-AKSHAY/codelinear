import {
  FunctionComponent,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { Box } from "@mui/material";
import styles from "./Nav.module.css";

export type NavType = {
  className?: string;
  homeButton1?: string;
  creditCard11?: string;
  swap1?: string;
  user11?: string;

  /** Variant props */
  property1?: string;

  /** Style props */
  navWidth?: CSSProperties["width"];
  navHeight?: CSSProperties["height"];
  navPadding?: CSSProperties["padding"];
  navGap?: CSSProperties["gap"];
  circleSignWidth?: CSSProperties["width"];
  circleSignBackdropFilter?: CSSProperties["backdropFilter"];
  rectangleBoxBackdropFilter?: CSSProperties["backdropFilter"];
  rectangleBoxBorderRadius?: CSSProperties["borderRadius"];
  utilityPaneHeight?: CSSProperties["height"];
  utilityPaneWidth?: CSSProperties["width"];
  groupBoxTop?: CSSProperties["top"];
  groupBoxWidth?: CSSProperties["width"];
  groupBoxHeight?: CSSProperties["height"];
  groupBoxGap?: CSSProperties["gap"];
  originAccessWidth?: CSSProperties["width"];
  originAccessHeight?: CSSProperties["height"];
  originAccessPadding?: CSSProperties["padding"];
  homeButton1IconHeight?: CSSProperties["height"];
  homeButton1IconWidth?: CSSProperties["width"];
  homeWidth?: CSSProperties["width"];
  homeHeight?: CSSProperties["height"];
  homeFontSize?: CSSProperties["fontSize"];
  rectangleBoxLeft?: CSSProperties["left"];
  rectangleBoxBorderRadius1?: CSSProperties["borderRadius"];
  rectangleBoxWidth?: CSSProperties["width"];
  rectangleBoxHeight?: CSSProperties["height"];
  groupBoxHeight1?: CSSProperties["height"];
  groupBoxWidth1?: CSSProperties["width"];
  groupBoxGap1?: CSSProperties["gap"];
  frameBoxWidth?: CSSProperties["width"];
  frameBoxHeight?: CSSProperties["height"];
  frameBoxPadding?: CSSProperties["padding"];
  creditCard11IconHeight?: CSSProperties["height"];
  creditCard11IconWidth?: CSSProperties["width"];
  cardWidth?: CSSProperties["width"];
  cardHeight?: CSSProperties["height"];
  cardFontSize?: CSSProperties["fontSize"];
  groupBoxHeight2?: CSSProperties["height"];
  groupBoxWidth2?: CSSProperties["width"];
  groupBoxGap2?: CSSProperties["gap"];
  frameBoxWidth1?: CSSProperties["width"];
  frameBoxHeight1?: CSSProperties["height"];
  frameBoxPadding1?: CSSProperties["padding"];
  swap1IconHeight?: CSSProperties["height"];
  swap1IconWidth?: CSSProperties["width"];
  transactionWidth?: CSSProperties["width"];
  transactionHeight?: CSSProperties["height"];
  transactionFontSize?: CSSProperties["fontSize"];
  groupBoxHeight3?: CSSProperties["height"];
  groupBoxWidth3?: CSSProperties["width"];
  groupBoxGap3?: CSSProperties["gap"];
  frameBoxWidth2?: CSSProperties["width"];
  frameBoxHeight2?: CSSProperties["height"];
  frameBoxPadding2?: CSSProperties["padding"];
  user11IconHeight?: CSSProperties["height"];
  user11IconWidth?: CSSProperties["width"];
  profileWidth?: CSSProperties["width"];
  profileHeight?: CSSProperties["height"];
  profileFontSize?: CSSProperties["fontSize"];
};

const Nav: FunctionComponent<NavType> = ({
  className = "",
  property1 = "Home",
  homeButton1,
  creditCard11,
  swap1,
  user11,
  navWidth,
  navHeight,
  navPadding,
  navGap,
  circleSignWidth,
  circleSignBackdropFilter,
  rectangleBoxBackdropFilter,
  rectangleBoxBorderRadius,
  utilityPaneHeight,
  utilityPaneWidth,
  groupBoxTop,
  groupBoxWidth,
  groupBoxHeight,
  groupBoxGap,
  originAccessWidth,
  originAccessHeight,
  originAccessPadding,
  homeButton1IconHeight,
  homeButton1IconWidth,
  homeWidth,
  homeHeight,
  homeFontSize,
  rectangleBoxLeft,
  rectangleBoxBorderRadius1,
  rectangleBoxWidth,
  rectangleBoxHeight,
  groupBoxHeight1,
  groupBoxWidth1,
  groupBoxGap1,
  frameBoxWidth,
  frameBoxHeight,
  frameBoxPadding,
  creditCard11IconHeight,
  creditCard11IconWidth,
  cardWidth,
  cardHeight,
  cardFontSize,
  groupBoxHeight2,
  groupBoxWidth2,
  groupBoxGap2,
  frameBoxWidth1,
  frameBoxHeight1,
  frameBoxPadding1,
  swap1IconHeight,
  swap1IconWidth,
  transactionWidth,
  transactionHeight,
  transactionFontSize,
  groupBoxHeight3,
  groupBoxWidth3,
  groupBoxGap3,
  frameBoxWidth2,
  frameBoxHeight2,
  frameBoxPadding2,
  user11IconHeight,
  user11IconWidth,
  profileWidth,
  profileHeight,
  profileFontSize,
}) => {
  const [activeTab, setActiveTab] = useState<string>(property1 as string);

  const navStyle: CSSProperties = useMemo(() => {
    return {
      width: navWidth,
      height: navHeight,
      padding: navPadding,
      gap: navGap,
    };
  }, [navWidth, navHeight, navPadding, navGap]);

  const circleSignStyle: CSSProperties = useMemo(() => {
    return {
      width: circleSignWidth,
      backdropFilter: circleSignBackdropFilter,
    };
  }, [circleSignWidth, circleSignBackdropFilter]);

  const rectangleBoxStyle: CSSProperties = useMemo(() => {
    return {
      backdropFilter: rectangleBoxBackdropFilter,
      borderRadius: rectangleBoxBorderRadius,
    };
  }, [rectangleBoxBackdropFilter, rectangleBoxBorderRadius]);

  const utilityPaneStyle: CSSProperties = useMemo(() => {
    return {
      height: utilityPaneHeight,
      width: utilityPaneWidth,
    };
  }, [utilityPaneHeight, utilityPaneWidth]);

  const groupBoxStyle: CSSProperties = useMemo(() => {
    return {
      top: groupBoxTop,
      width: groupBoxWidth,
      height: groupBoxHeight,
      gap: groupBoxGap,
    };
  }, [groupBoxTop, groupBoxWidth, groupBoxHeight, groupBoxGap]);

  const originAccessStyle: CSSProperties = useMemo(() => {
    return {
      width: originAccessWidth,
      height: originAccessHeight,
      padding: originAccessPadding,
    };
  }, [originAccessWidth, originAccessHeight, originAccessPadding]);

  const homeButton1IconStyle: CSSProperties = useMemo(() => {
    return {
      height: homeButton1IconHeight,
      width: homeButton1IconWidth,
    };
  }, [homeButton1IconHeight, homeButton1IconWidth]);

  const homeStyle: CSSProperties = useMemo(() => {
    return {
      width: homeWidth,
      height: homeHeight,
      fontSize: homeFontSize,
    };
  }, [homeWidth, homeHeight, homeFontSize]);

  const rectangleBox1Style: CSSProperties = useMemo(() => {
    return {
      left: rectangleBoxLeft,
      borderRadius: rectangleBoxBorderRadius1,
      width: rectangleBoxWidth,
      height: rectangleBoxHeight,
    };
  }, [
    rectangleBoxLeft,
    rectangleBoxBorderRadius1,
    rectangleBoxWidth,
    rectangleBoxHeight,
  ]);

  const groupBox1Style: CSSProperties = useMemo(() => {
    return {
      height: groupBoxHeight1,
      width: groupBoxWidth1,
      gap: groupBoxGap1,
    };
  }, [groupBoxHeight1, groupBoxWidth1, groupBoxGap1]);

  const frameBoxStyle: CSSProperties = useMemo(() => {
    return {
      width: frameBoxWidth,
      height: frameBoxHeight,
      padding: frameBoxPadding,
    };
  }, [frameBoxWidth, frameBoxHeight, frameBoxPadding]);

  const creditCard11IconStyle: CSSProperties = useMemo(() => {
    return {
      height: creditCard11IconHeight,
      width: creditCard11IconWidth,
    };
  }, [creditCard11IconHeight, creditCard11IconWidth]);

  const cardStyle: CSSProperties = useMemo(() => {
    return {
      width: cardWidth,
      height: cardHeight,
      fontSize: cardFontSize,
    };
  }, [cardWidth, cardHeight, cardFontSize]);

  const groupBox2Style: CSSProperties = useMemo(() => {
    return {
      height: groupBoxHeight2,
      width: groupBoxWidth2,
      gap: groupBoxGap2,
    };
  }, [groupBoxHeight2, groupBoxWidth2, groupBoxGap2]);

  const frameBox1Style: CSSProperties = useMemo(() => {
    return {
      width: frameBoxWidth1,
      height: frameBoxHeight1,
      padding: frameBoxPadding1,
    };
  }, [frameBoxWidth1, frameBoxHeight1, frameBoxPadding1]);

  const swap1IconStyle: CSSProperties = useMemo(() => {
    return {
      height: swap1IconHeight,
      width: swap1IconWidth,
    };
  }, [swap1IconHeight, swap1IconWidth]);

  const transactionStyle: CSSProperties = useMemo(() => {
    return {
      width: transactionWidth,
      height: transactionHeight,
      fontSize: transactionFontSize,
    };
  }, [transactionWidth, transactionHeight, transactionFontSize]);

  const groupBox3Style: CSSProperties = useMemo(() => {
    return {
      height: groupBoxHeight3,
      width: groupBoxWidth3,
      gap: groupBoxGap3,
    };
  }, [groupBoxHeight3, groupBoxWidth3, groupBoxGap3]);

  const frameBox2Style: CSSProperties = useMemo(() => {
    return {
      width: frameBoxWidth2,
      height: frameBoxHeight2,
      padding: frameBoxPadding2,
    };
  }, [frameBoxWidth2, frameBoxHeight2, frameBoxPadding2]);

  const user11IconStyle: CSSProperties = useMemo(() => {
    return {
      height: user11IconHeight,
      width: user11IconWidth,
    };
  }, [user11IconHeight, user11IconWidth]);

  const profileStyle: CSSProperties = useMemo(() => {
    return {
      width: profileWidth,
      height: profileHeight,
      fontSize: profileFontSize,
    };
  }, [profileWidth, profileHeight, profileFontSize]);

  return (
    <Box
      className={[styles.nav, className].join(" ")}
      data-property1={activeTab}
      style={navStyle}
    >
      <Box className={styles.circleSign} style={circleSignStyle} />
      <Box className={styles.navChild} style={rectangleBoxStyle} />

      {/* Home Tab */}
      <Box
        className={styles.utilityPane}
        style={{ ...utilityPaneStyle, cursor: "pointer" }}
        onClick={() => setActiveTab("Home")}
        role="button"
        aria-current={activeTab === "Home" ? "page" : undefined}
        aria-label="Home"
      >
        <Box className={styles.originAccessParent} style={groupBoxStyle}>
          <Box className={styles.originAccess} style={originAccessStyle}>
            <img
              className={styles.homeButton1Icon}
              alt=""
              src={homeButton1}
              style={homeButton1IconStyle}
            />
          </Box>
          <div className={styles.home} style={homeStyle}>
            Home
          </div>
        </Box>
        {activeTab === "Home" && (
          <Box className={styles.utilityPaneChild} style={rectangleBox1Style} />
        )}
      </Box>

      {/* Card Tab */}
      <Box
        className={styles.frameParent}
        style={{ ...groupBox1Style, cursor: "pointer" }}
        onClick={() => setActiveTab("Card")}
        role="button"
        aria-current={activeTab === "Card" ? "page" : undefined}
        aria-label="Card"
      >
        <Box className={styles.creditCard11Wrapper} style={frameBoxStyle}>
          <img
            className={styles.creditCard11Icon}
            alt=""
            src={creditCard11}
            style={creditCard11IconStyle}
          />
        </Box>
        <div className={styles.card} style={cardStyle}>
          Card
        </div>
        {activeTab === "Card" && (
          <Box
            style={{
              position: "absolute",
              top: 0,
              left: "0.044rem",
              borderRadius: "16.5px",
              backgroundColor: "#081e69",
              width: "1.588rem",
              height: "0.063rem",
            }}
          />
        )}
      </Box>

      {/* Transaction Tab */}
      <Box
        className={styles.frameGroup}
        style={{ ...groupBox2Style, cursor: "pointer" }}
        onClick={() => setActiveTab("Transaction")}
        role="button"
        aria-current={activeTab === "Transaction" ? "page" : undefined}
        aria-label="Transaction"
      >
        <Box className={styles.swap1Wrapper} style={frameBox1Style}>
          <img
            className={styles.swap1Icon}
            alt=""
            src={swap1}
            style={swap1IconStyle}
          />
        </Box>
        <div className={styles.transaction} style={transactionStyle}>
          Transaction
        </div>
        {activeTab === "Transaction" && (
          <Box
            style={{
              position: "absolute",
              top: 0,
              left: "0.044rem",
              borderRadius: "16.5px",
              backgroundColor: "#081e69",
              width: "1.588rem",
              height: "0.063rem",
            }}
          />
        )}
      </Box>

      {/* Profile Tab */}
      <Box
        className={styles.frameContainer}
        style={{ ...groupBox3Style, cursor: "pointer" }}
        onClick={() => setActiveTab("Profile")}
        role="button"
        aria-current={activeTab === "Profile" ? "page" : undefined}
        aria-label="Profile"
      >
        <Box className={styles.user11Wrapper} style={frameBox2Style}>
          <img
            className={styles.user11Icon}
            alt=""
            src={user11}
            style={user11IconStyle}
          />
        </Box>
        <div className={styles.profile} style={profileStyle}>
          Profile
        </div>
        {activeTab === "Profile" && (
          <Box
            style={{
              position: "absolute",
              top: 0,
              left: "0.044rem",
              borderRadius: "16.5px",
              backgroundColor: "#081e69",
              width: "1.588rem",
              height: "0.063rem",
            }}
          />
        )}
      </Box>
    </Box>
  );
};

export default Nav;
