import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";
import styles from "./ItemsStack.module.css";

export type ItemsStackType = {
  className?: string;
  iPhone13Pro?: string;
  fullyCompliantWithRegulatory?: string;
  theGovernanceOfRiskManagement?: string;
  preIntegratedSecuritySystem?: string;
  fullyCompliantWithRegulatory1?: string;
  digitallyConnectedCore?: string;

  /** Style props */
  frameBoxWidth?: CSSProperties["width"];
  preIntegratedSecuritySystemFlex?: CSSProperties["flex"];
  preIntegratedSecuritySystemWidth?: CSSProperties["width"];
  preIntegratedSecuritySystemDisplay?: CSSProperties["display"];
  integrationModuleWidth?: CSSProperties["width"];
  integrationModuleAlignItems?: CSSProperties["alignItems"];
  fullyCompliantWithFlex?: CSSProperties["flex"];
  fullyCompliantWithWidth?: CSSProperties["width"];
  fullyCompliantWithDisplay?: CSSProperties["display"];
  platformComponentWidth?: CSSProperties["width"];
  platformComponentJustifyContent?: CSSProperties["justifyContent"];
  digitallyConnectedCoreFlex?: CSSProperties["flex"];
  digitallyConnectedCoreWidth?: CSSProperties["width"];
  digitallyConnectedCoreDisplay?: CSSProperties["display"];
};

const ItemsStack: FunctionComponent<ItemsStackType> = ({
  className = "",
  iPhone13Pro,
  fullyCompliantWithRegulatory,
  theGovernanceOfRiskManagement,
  preIntegratedSecuritySystem,
  fullyCompliantWithRegulatory1,
  digitallyConnectedCore,
  frameBoxWidth,
  preIntegratedSecuritySystemFlex,
  preIntegratedSecuritySystemWidth,
  preIntegratedSecuritySystemDisplay,
  integrationModuleWidth,
  integrationModuleAlignItems,
  fullyCompliantWithFlex,
  fullyCompliantWithWidth,
  fullyCompliantWithDisplay,
  platformComponentWidth,
  platformComponentJustifyContent,
  digitallyConnectedCoreFlex,
  digitallyConnectedCoreWidth,
  digitallyConnectedCoreDisplay,
}) => {
  const frameBox5Style: CSSProperties = useMemo(() => {
    return {
      width: frameBoxWidth,
    };
  }, [frameBoxWidth]);

  const preIntegratedSecuritySystemStyle: CSSProperties = useMemo(() => {
    return {
      flex: preIntegratedSecuritySystemFlex,
      width: preIntegratedSecuritySystemWidth,
      display: preIntegratedSecuritySystemDisplay,
    };
  }, [
    preIntegratedSecuritySystemFlex,
    preIntegratedSecuritySystemWidth,
    preIntegratedSecuritySystemDisplay,
  ]);

  const integrationModuleStyle: CSSProperties = useMemo(() => {
    return {
      width: integrationModuleWidth,
      alignItems: integrationModuleAlignItems,
    };
  }, [integrationModuleWidth, integrationModuleAlignItems]);

  const fullyCompliantWithStyle: CSSProperties = useMemo(() => {
    return {
      flex: fullyCompliantWithFlex,
      width: fullyCompliantWithWidth,
      display: fullyCompliantWithDisplay,
    };
  }, [
    fullyCompliantWithFlex,
    fullyCompliantWithWidth,
    fullyCompliantWithDisplay,
  ]);

  const platformComponentStyle: CSSProperties = useMemo(() => {
    return {
      width: platformComponentWidth,
      justifyContent: platformComponentJustifyContent,
    };
  }, [platformComponentWidth, platformComponentJustifyContent]);

  const digitallyConnectedCoreStyle: CSSProperties = useMemo(() => {
    return {
      flex: digitallyConnectedCoreFlex,
      width: digitallyConnectedCoreWidth,
      display: digitallyConnectedCoreDisplay,
    };
  }, [
    digitallyConnectedCoreFlex,
    digitallyConnectedCoreWidth,
    digitallyConnectedCoreDisplay,
  ]);

  return (
    <section className={[styles.itemsStack, className].join(" ")}>
      <img
        className={styles.iphone13Pro}
        loading="lazy"
        alt=""
        src={iPhone13Pro}
      />
      <Box className={styles.itemHolderParent}>
        <Box className={styles.itemHolder}>
          <Box className={styles.stackDetails}>
            <img
              className={styles.stackDetailsChild}
              alt=""
              src="/Information-Panel.svg"
            />
            <div className={styles.fullyCompliantWith}>
              {fullyCompliantWithRegulatory}
            </div>
          </Box>
          <div className={styles.theGovernanceOf}>
            {theGovernanceOfRiskManagement}
          </div>
        </Box>
        <Box className={styles.framingPanel}>
          <Box
            className={styles.secureIntegrationsParent}
            style={frameBox5Style}
          >
            <img
              className={styles.secureIntegrationsIcon}
              alt=""
              src="/Information-Panel.svg"
            />
            <div
              className={styles.preIntegratedSecuritySystem}
              style={preIntegratedSecuritySystemStyle}
            >
              {preIntegratedSecuritySystem}
            </div>
          </Box>
          <Box
            className={styles.integrationModule}
            style={integrationModuleStyle}
          >
            <img
              className={styles.secureIntegrationsIcon}
              alt=""
              src="/Information-Panel.svg"
            />
            <div
              className={styles.preIntegratedSecuritySystem}
              style={fullyCompliantWithStyle}
            >
              {fullyCompliantWithRegulatory1}
            </div>
          </Box>
          <Box
            className={styles.platformComponent}
            style={platformComponentStyle}
          >
            <img
              className={styles.secureIntegrationsIcon}
              alt=""
              src="/Information-Panel.svg"
            />
            <div
              className={styles.preIntegratedSecuritySystem}
              style={digitallyConnectedCoreStyle}
            >
              {digitallyConnectedCore}
            </div>
          </Box>
        </Box>
      </Box>
    </section>
  );
};

export default ItemsStack;
