import { FunctionComponent, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import Nav from "./Nav";
import Logo from "./Logo";
import styles from "./Desktop.module.css";

export type DesktopType = {
  className?: string;
};

const Desktop: FunctionComponent<DesktopType> = ({ className = "" }) => {
  const [logoItems] = useState([
    {
      name1: "Shell" as const,
      vector: "/Vector.svg",
      sHELLS: "SHELLS",
      logoGap: "0.287rem" as const,
      sHELLSMargin: undefined,
    },
    {
      name1: "SmartFinder" as const,
      vector: "/Group-45.svg",
      sHELLS: "SmartFinder",
      logoGap: "0.287rem" as const,
      sHELLSMargin: undefined,
    },
    {
      name1: "Zoomerr" as const,
      vector: "/Vector1.svg",
      sHELLS: "Zoomerr",
      logoGap: "0.287rem" as const,
      sHELLSMargin: undefined,
    },
    {
      name1: "ArtVenue" as const,
      vector: "/Group-46.svg",
      sHELLS: "ArtVenue",
      logoGap: "0.287rem" as const,
      sHELLSMargin: undefined,
    },
    {
      name1: "Kontrastr" as const,
      vector: "/Group-47.svg",
      sHELLS: "kontrastr",
      logoGap: "0.287rem" as const,
      sHELLSMargin: undefined,
    },
    {
      name1: "Waves" as const,
      vector: "/Vector2.svg",
      sHELLS: "SHELLS",
      logoGap: "0.287rem" as const,
      sHELLSMargin: undefined,
    },
  ]);
  return (
    <section className={[styles.desktop1, className].join(" ")}>
      <Box className={styles.circleMark} />
      <section className={styles.application}>
        <Box className={styles.websiteContent}>
          <Box className={styles.essentialView}>
            <Box className={styles.informationLayer}>
              <Typography
                className={styles.theNewFoundation}
                variant="inherit"
                variantMapping={{ inherit: "h1" }}
                sx={{
                  fontWeight: "500",
                  lineHeight: "120%",
                  letterSpacing: "-0.01em",
                }}
              >
                The new foundation of modern banking
              </Typography>
              <div className={styles.weDriveInnovation}>
                We drive innovation and growth, provide seamless customer
                experience and operational excellence
              </div>
            </Box>
            <Box className={styles.interactControls}>
              <Button
                className={styles.interactControlsChild}
                disableElevation
                variant="contained"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                sx={{
                  color: "#fff",
                  fontSize: "15",
                  background: "linear-gradient(106.53deg, #00b4fd, #003ace)",
                  borderRadius: "10px",
                  "&:hover": {
                    background: "linear-gradient(106.53deg, #00b4fd, #003ace)",
                  },
                }}
              >
                REQUEST DEMO
              </Button>
              <Button
                className={styles.interactControlsItem}
                disableElevation
                variant="outlined"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                sx={{
                  color: "#e9f4f9",
                  fontSize: "15",
                  borderColor: "#e9f4f9",
                  borderRadius: "10px",
                  "&:hover": { borderColor: "#e9f4f9" },
                }}
              >
                Contact Us
              </Button>
            </Box>
          </Box>
        </Box>
        <Box className={styles.photographyGraphic}>
          <img
            className={styles.pexelsPhotoByAndreaPiacqua}
            alt=""
            src="/Pexels-Photo-by-Andrea-Piacquadio@2x.png"
          />
          <Box className={styles.home}>
            <Box className={styles.dashboardPanel}>
              <Box className={styles.topPanel}>
                <Box className={styles.informationZone}>
                  <img
                    className={styles.displayHeaderIcon}
                    alt=""
                    src="/Display-Header@2x.png"
                  />
                  <Box className={styles.profileAccess}>
                    <Box className={styles.toniKrossParent}>
                      <Typography
                        className={styles.toniKross}
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ fontWeight: "700" }}
                      >
                        Toni Kross
                      </Typography>
                      <div className={styles.goodMorning}>Good Morning</div>
                    </Box>
                  </Box>
                </Box>
                <Box className={styles.topPanelInner}>
                  <img
                    className={styles.frameChild}
                    alt=""
                    src="/Group-5.svg"
                  />
                </Box>
              </Box>
              <Box className={styles.financeStatus}>
                <Box className={styles.totalBalanceParent}>
                  <div className={styles.totalBalance}>Total balance</div>
                  <div className={styles.usd}>$42,295.00 USD</div>
                </Box>
                <Box className={styles.financeSeperator} />
              </Box>
              <Box className={styles.frameParent}>
                <Box className={styles.moneyTransferParent}>
                  <Box className={styles.moneyTransfer}>
                    <Box className={styles.rectangleParent}>
                      <Box className={styles.frameItem} />
                      <img
                        className={styles.transferMoney1Icon}
                        alt=""
                        src="/transfer-money-1.svg"
                      />
                    </Box>
                  </Box>
                  <div className={styles.totalBalance}>Fund Transfer</div>
                </Box>
                <Box className={styles.moneyTransferParent}>
                  <Box className={styles.amountBox}>
                    <Box className={styles.rectangleGroup}>
                      <Box className={styles.frameInner} />
                      <img
                        className={styles.dollar1Icon}
                        alt=""
                        src="/dollar-1.svg"
                      />
                    </Box>
                  </Box>
                  <div className={styles.addMoney}>Add Money</div>
                </Box>
                <Box className={styles.moneyTransferParent}>
                  <img
                    className={styles.groupIcon}
                    loading="lazy"
                    alt=""
                    src="/Group-7.svg"
                  />
                  <Box className={styles.addOptions}>
                    <div className={styles.more}>More</div>
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box className={styles.activityInterface}>
              <div className={styles.recentActivity}>Recent activity</div>
              <Box className={styles.durationMenu}>
                <Box className={styles.periodSettings}>
                  <Box className={styles.dateRange}>
                    <div className={styles.thisDay}>This Day</div>
                  </Box>
                  <Box className={styles.dateRange2}>
                    <div className={styles.thisDay}>This Week</div>
                  </Box>
                  <Box className={styles.dateRange3}>
                    <div className={styles.thisDay}>This Month</div>
                  </Box>
                  <Box className={styles.dateRange4}>
                    <div className={styles.thisDay}>6 Month</div>
                  </Box>
                </Box>
              </Box>
              <Box className={styles.transactionsLists}>
                <Box className={styles.pointsHubParent}>
                  <Box className={styles.pointsHub}>
                    <Box className={styles.transferHistory}>
                      <img
                        className={styles.transferHistoryChild}
                        alt=""
                        src="/Group-16.svg"
                      />
                      <Box className={styles.frameContainer}>
                        <Box className={styles.toJinParent}>
                          <div className={styles.toJin}>To Jin</div>
                          <Box className={styles.sequence}>
                            <Box className={styles.circleSetsWrapper}>
                              <Box className={styles.circleSets} />
                            </Box>
                            <div className={styles.work}>Work</div>
                          </Box>
                        </Box>
                        <div className={styles.jun2022}>12 jun 2022</div>
                      </Box>
                    </Box>
                    <Box className={styles.delimiters}>
                      <div className={styles.markers}>-$59</div>
                    </Box>
                  </Box>
                  <Box className={styles.trails} />
                </Box>
              </Box>
              <Box className={styles.transactionsLists}>
                <Box className={styles.pointsHubParent}>
                  <Box className={styles.categoryParent}>
                    <Box className={styles.transferHistory}>
                      <img
                        className={styles.transferHistoryChild}
                        alt=""
                        src="/Group-17.svg"
                      />
                      <Box className={styles.frameContainer}>
                        <Box className={styles.fromGoogleParent}>
                          <div className={styles.fromGoogle}>From Google</div>
                          <Box className={styles.symbolicBounds}>
                            <Box className={styles.ellipseWrapper}>
                              <Box className={styles.ellipseDiv} />
                            </Box>
                            <div className={styles.salary}>Salary</div>
                          </Box>
                        </Box>
                        <div className={styles.jun20222}>10 jun 2022</div>
                      </Box>
                    </Box>
                    <Box className={styles.delimiters}>
                      <div className={styles.toJin}>+$859</div>
                    </Box>
                  </Box>
                  <Box className={styles.trails} />
                </Box>
              </Box>
              <Box className={styles.transactionsLists3}>
                <Box className={styles.pointsHubParent}>
                  <Box className={styles.frameParent6}>
                    <Box className={styles.frameParent7}>
                      <img
                        className={styles.transferHistoryChild}
                        alt=""
                        src="/Group-16.svg"
                      />
                      <Box className={styles.frameContainer}>
                        <Box className={styles.toDavidParent}>
                          <div className={styles.toDavid}>To David</div>
                          <Box className={styles.frameParent9}>
                            <Box className={styles.ellipseWrapper}>
                              <Box className={styles.ellipseDiv} />
                            </Box>
                            <div className={styles.work}>Work</div>
                          </Box>
                        </Box>
                        <div className={styles.jun20223}>7 jun 2022</div>
                      </Box>
                    </Box>
                    <Box className={styles.delimiters}>
                      <div className={styles.div2}>-$479</div>
                    </Box>
                  </Box>
                  <Box className={styles.trails} />
                </Box>
              </Box>
            </Box>
            <Box className={styles.bonusInfo}>
              <Box className={styles.itemizedDetail}>
                <Box className={styles.frameParent10}>
                  <Box className={styles.categoryParent}>
                    <Box className={styles.transferHistory}>
                      <img
                        className={styles.transferHistoryChild}
                        alt=""
                        src="/Group-171.svg"
                      />
                      <Box className={styles.frameContainer}>
                        <Box className={styles.fromGoogleParent}>
                          <div className={styles.fromGoogle}>From Google</div>
                          <Box className={styles.symbolicBounds}>
                            <Box className={styles.ellipseWrapper}>
                              <Box className={styles.ellipseDiv} />
                            </Box>
                            <div className={styles.bonus}>Bonus</div>
                          </Box>
                        </Box>
                        <div className={styles.jun20222}>10 jun 2022</div>
                      </Box>
                    </Box>
                    <Box className={styles.delimiters}>
                      <div className={styles.toJin}>+$859</div>
                    </Box>
                  </Box>
                  <Box className={styles.trails} />
                </Box>
              </Box>
              <Nav
                property1="Home"
                homeButton1="/006-home-button-1.svg"
                creditCard11="/004-credit-card-1-1.svg"
                swap1="/002-swap-1.svg"
                user11="/008-user-1-1.svg"
              />
            </Box>
          </Box>
          <Box className={styles.screenArea}>
            <Box className={styles.home2}>
              <Box className={styles.headingHolderWrapper}>
                <Box className={styles.headingHolder}>
                  <Box className={styles.greetingSpace}>
                    <img
                      className={styles.cornerBoxIcon}
                      loading="lazy"
                      alt=""
                      src="/Corner-Box@2x.png"
                    />
                    <Box className={styles.greetWrapper}>
                      <Box className={styles.toniKrossGroup}>
                        <Typography
                          className={styles.toniKross2}
                          variant="inherit"
                          variantMapping={{ inherit: "b" }}
                          sx={{ fontWeight: "700" }}
                        >
                          Toni Kross
                        </Typography>
                        <div className={styles.goodMorning2}>Good Morning</div>
                      </Box>
                    </Box>
                  </Box>
                  <Box className={styles.profilePlace}>
                    <img
                      className={styles.profilePlaceChild}
                      alt=""
                      src="/Group-51.svg"
                    />
                  </Box>
                </Box>
              </Box>
              <Box className={styles.accountSpace}>
                <Box className={styles.balanceSpace}>
                  <Box className={styles.totalBalanceGroup}>
                    <div className={styles.totalBalance2}>Total balance</div>
                    <div className={styles.usd2}>$42,295.00 USD</div>
                  </Box>
                  <Box className={styles.dottedSplitter} />
                </Box>
              </Box>
              <Box className={styles.functionsListWrapper}>
                <Box className={styles.functionsList}>
                  <Box className={styles.dispatchRouteParent}>
                    <Box className={styles.dispatchRoute}>
                      <Box className={styles.rectangleContainer}>
                        <Box className={styles.rectangleDiv} />
                        <img
                          className={styles.transferMoney1Icon2}
                          alt=""
                          src="/transfer-money-1.svg"
                        />
                      </Box>
                    </Box>
                    <div className={styles.totalBalance2}>Fund Transfer</div>
                  </Box>
                  <Box className={styles.dispatchRouteParent}>
                    <Box className={styles.fundFlow}>
                      <Box className={styles.rectangleParent2}>
                        <Box className={styles.frameChild7} />
                        <img
                          className={styles.dollar1Icon2}
                          alt=""
                          src="/dollar-1.svg"
                        />
                      </Box>
                    </Box>
                    <div className={styles.addMoney2}>Add Money</div>
                  </Box>
                  <Box className={styles.dispatchRouteParent}>
                    <img
                      className={styles.frameChild8}
                      loading="lazy"
                      alt=""
                      src="/Group-71.svg"
                    />
                    <Box className={styles.entryTriggers}>
                      <div className={styles.more2}>More</div>
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Box className={styles.recordsView}>
                <Box className={styles.recentsContainer}>
                  <Box className={styles.recurrenceSpace}>
                    <div className={styles.recentActivity2}>
                      Recent activity
                    </div>
                    <Box className={styles.activityWindow}>
                      <Box className={styles.timeBounds}>
                        <Box className={styles.aspectCollection}>
                          <div className={styles.thisDay2}>This Day</div>
                        </Box>
                        <Box className={styles.aspectCollection2}>
                          <div className={styles.thisDay2}>This Week</div>
                        </Box>
                        <Box className={styles.aspectCollection3}>
                          <div className={styles.thisDay2}>This Month</div>
                        </Box>
                        <Box className={styles.aspectCollection4}>
                          <div className={styles.thisDay2}>6 Month</div>
                        </Box>
                      </Box>
                    </Box>
                    <Box className={styles.flowPeriods}>
                      <Box className={styles.originLabelParent}>
                        <Box className={styles.originLabel}>
                          <Box className={styles.transactionDurations}>
                            <img
                              className={styles.transactionDurationsChild}
                              alt=""
                              src="/Group-161.svg"
                            />
                            <Box className={styles.frameParent13}>
                              <Box className={styles.toJinGroup}>
                                <div className={styles.toJin2}>To Jin</div>
                                <Box className={styles.periodSpans}>
                                  <Box className={styles.repaymentOrigin}>
                                    <Box className={styles.faceCircles} />
                                  </Box>
                                  <div className={styles.work3}>Work</div>
                                </Box>
                              </Box>
                              <div className={styles.jun20225}>12 jun 2022</div>
                            </Box>
                          </Box>
                          <Box className={styles.frame}>
                            <div className={styles.div3}>-$59</div>
                          </Box>
                        </Box>
                        <Box className={styles.horizontalPaths} />
                      </Box>
                    </Box>
                    <Box className={styles.flowPeriods}>
                      <Box className={styles.originLabelParent}>
                        <Box className={styles.frameParent15}>
                          <Box className={styles.frameParent16}>
                            <img
                              className={styles.transactionDurationsChild}
                              alt=""
                              src="/Group-172.svg"
                            />
                            <Box className={styles.frameParent13}>
                              <Box className={styles.fromGoogleContainer}>
                                <div className={styles.fromGoogle3}>
                                  From Google
                                </div>
                                <Box className={styles.frameParent18}>
                                  <Box className={styles.ellipseFrame}>
                                    <Box className={styles.frameChild10} />
                                  </Box>
                                  <div className={styles.salary2}>Salary</div>
                                </Box>
                              </Box>
                              <div className={styles.jun20225}>10 jun 2022</div>
                            </Box>
                          </Box>
                          <Box className={styles.frame}>
                            <div className={styles.div4}>+$859</div>
                          </Box>
                        </Box>
                        <Box className={styles.horizontalPaths} />
                      </Box>
                    </Box>
                    <Box className={styles.flowPeriods}>
                      <Box className={styles.originLabelParent}>
                        <Box className={styles.frameParent20}>
                          <Box className={styles.transactionDurations}>
                            <img
                              className={styles.transactionDurationsChild}
                              alt=""
                              src="/Group-161.svg"
                            />
                            <Box className={styles.frameParent13}>
                              <Box className={styles.toDavidGroup}>
                                <div className={styles.toDavid2}>To David</div>
                                <Box className={styles.frameParent23}>
                                  <Box className={styles.ellipseFrame}>
                                    <Box className={styles.frameChild10} />
                                  </Box>
                                  <div className={styles.work3}>Work</div>
                                </Box>
                              </Box>
                              <div className={styles.jun20227}>7 jun 2022</div>
                            </Box>
                          </Box>
                          <Box className={styles.frame}>
                            <div className={styles.div5}>-$479</div>
                          </Box>
                        </Box>
                        <Box className={styles.horizontalPaths} />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Box className={styles.frameParent24}>
                <Box className={styles.frameWrapper}>
                  <Box className={styles.frameParent25}>
                    <Box className={styles.frameParent26}>
                      <Box className={styles.frameParent27}>
                        <img
                          className={styles.frameChild15}
                          loading="lazy"
                          alt=""
                          src="/Group-173.svg"
                        />
                        <Box className={styles.frameParent28}>
                          <Box className={styles.fromGoogleParent2}>
                            <div className={styles.fromGoogle4}>
                              From Google
                            </div>
                            <Box className={styles.frameParent29}>
                              <Box className={styles.repaymentOrigin}>
                                <Box className={styles.frameChild16} />
                              </Box>
                              <div className={styles.bonus2}>Bonus</div>
                            </Box>
                          </Box>
                          <div className={styles.jun20228}>10 jun 2022</div>
                        </Box>
                      </Box>
                      <Box className={styles.spacing}>
                        <div className={styles.div6}>+$859</div>
                      </Box>
                    </Box>
                    <Box className={styles.frameChild17} />
                  </Box>
                </Box>
                <Nav
                  property1="Home"
                  homeButton1="/006-home-button-11.svg"
                  creditCard11="/004-credit-card-1-11.svg"
                  swap1="/002-swap-11.svg"
                  user11="/008-user-1-11.svg"
                  navWidth="16.719rem"
                  navHeight="3.431rem"
                  navPadding="0rem 1.031rem 0.506rem"
                  navGap="2.187rem"
                  circleSignWidth="3.431rem"
                  circleSignBackdropFilter="blur(54.9px)"
                  rectangleBoxBackdropFilter="blur(54.9px)"
                  rectangleBoxBorderRadius="20.58px 20.58px 0px 0px"
                  utilityPaneHeight="2.925rem"
                  utilityPaneWidth="1.688rem"
                  groupBoxTop="0.556rem"
                  groupBoxWidth="1.688rem"
                  groupBoxHeight="2.369rem"
                  groupBoxGap="0.337rem"
                  originAccessWidth="1.331rem"
                  originAccessHeight="1.031rem"
                  originAccessPadding="0rem 0rem 0rem 0.3rem"
                  homeButton1IconHeight="1.031rem"
                  homeButton1IconWidth="1.031rem"
                  homeWidth="1.688rem"
                  homeHeight="1rem"
                  homeFontSize="0.6rem"
                  rectangleBoxLeft="0.044rem"
                  rectangleBoxBorderRadius1="16.5px"
                  rectangleBoxWidth="1.588rem"
                  rectangleBoxHeight="0.063rem"
                  groupBoxHeight1="2.369rem"
                  groupBoxWidth1="1.438rem"
                  groupBoxGap1="0.337rem"
                  frameBoxWidth="1.25rem"
                  frameBoxHeight="1.031rem"
                  frameBoxPadding="0rem 0rem 0rem 0.218rem"
                  creditCard11IconHeight="1.031rem"
                  creditCard11IconWidth="1.031rem"
                  cardWidth="1.438rem"
                  cardHeight="1rem"
                  cardFontSize="0.6rem"
                  groupBoxHeight2="2.369rem"
                  groupBoxWidth2="3.25rem"
                  groupBoxGap2="0.337rem"
                  frameBoxWidth1="2.106rem"
                  frameBoxHeight1="1.031rem"
                  frameBoxPadding1="0rem 0rem 0rem 1.075rem"
                  swap1IconHeight="1.031rem"
                  swap1IconWidth="1.031rem"
                  transactionWidth="3.25rem"
                  transactionHeight="1rem"
                  transactionFontSize="0.6rem"
                  groupBoxHeight3="2.369rem"
                  groupBoxWidth3="1.688rem"
                  groupBoxGap3="0.337rem"
                  frameBoxWidth2="1.375rem"
                  frameBoxHeight2="1.031rem"
                  frameBoxPadding2="0rem 0rem 0rem 0.343rem"
                  user11IconHeight="1.031rem"
                  user11IconWidth="1.031rem"
                  profileWidth="1.688rem"
                  profileHeight="1rem"
                  profileFontSize="0.6rem"
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </section>
      <Box className={styles.trustedByParent}>
        <div className={styles.trustedBy}>trusted by:</div>
        <Box className={styles.row}>
          {logoItems.map((item, index) => (
            <Logo
              key={index}
              name1={item.name1}
              vector={item.vector}
              sHELLS={item.sHELLS}
              logoGap={item.logoGap}
              sHELLSMargin={item.sHELLSMargin}
            />
          ))}
        </Box>
      </Box>
    </section>
  );
};

export default Desktop;
