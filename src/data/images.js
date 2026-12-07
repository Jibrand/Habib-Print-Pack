import logo from "../assets/images/logo/hppl-logo.png";
import heroPress from "../assets/images/hero/offset-press-floor.jpg";
import workshop from "../assets/images/about/creative-planning-workshop.jpg";
import handshake from "../assets/images/about/partnership-handshake-illustration.jpg";
import colourVision from "../assets/images/about/printing-colour-vision.jpg";
import chairmanMessage from "../assets/images/about/chairmans-message-writing.jpg";
import serviceEquipment from "../assets/images/services/bobst-production-equipment.jpg";
import prepressTeam from "../assets/images/team/prepress-design-team.jpg";
import contactArtwork from "../assets/images/contact/phone-and-email-illustration.jpg";
import fiveColourPress from "../assets/images/machines/heidelberg-five-colour-offset-press.jpg";
import gtoPress from "../assets/images/machines/heidelberg-gto-52-offset-press.jpg";
import twoColourPress from "../assets/images/machines/heidelberg-two-colour-offset-press.jpg";
import bobstCutter from "../assets/images/machines/bobst-102-die-cutter.jpg";
import cylinderCutter from "../assets/images/machines/heidelberg-cylinder-die-cutter.jpg";
import handFeedCutter from "../assets/images/machines/hand-feed-die-cutter.jpg";
import pastingLine from "../assets/images/machines/carton-pasting-line.jpg";
import pastingFeed from "../assets/images/machines/carton-pasting-feed.jpg";
import pastingConveyor from "../assets/images/machines/carton-pasting-conveyor.jpg";
import polarCutter from "../assets/images/machines/polar-paper-cutter.jpg";
import laminationMachine from "../assets/images/machines/glossy-lamination-machine.jpg";
import confectionery from "../assets/images/products/confectionery-folding-cartons.jpg";
import display from "../assets/images/products/counter-display-carton.jpg";
import biscuits from "../assets/images/products/biscuit-retail-cartons.jpg";
import cookies from "../assets/images/products/cookie-retail-cartons.jpg";
import supplements from "../assets/images/products/vitamin-c-supplement-cartons.jpg";
import babyCare from "../assets/images/products/baby-care-retail-carton.jpg";
import personalCare from "../assets/images/products/personal-care-cartons.jpg";
import stationery from "../assets/images/products/stationery-retail-cartons.jpg";
import ledBulbs from "../assets/images/products/led-bulb-retail-cartons.jpg";
import spices from "../assets/images/products/spice-blend-cartons.jpg";

export const images = {
  logo: { main: { src: logo, alt: "HPPL Group of Companies logo" } },
  hero: { src: heroPress, alt: "Multi-unit offset press on the production floor" },
  about: {
    workshop: { src: workshop, alt: "People reviewing design materials around a worktable" },
    partnership: { src: handshake, alt: "" },
    vision: { src: colourVision, alt: "" },
    chairmanMessage: { src: chairmanMessage, alt: "" },
  },
  services: { src: serviceEquipment, alt: "Bobst production equipment on a factory floor" },
  team: { src: prepressTeam, alt: "Prepress designers preparing layouts at their workstations" },
  contact: { src: contactArtwork, alt: "" },
  products: {
    confectionery: { src: confectionery, alt: "Colourful printed folding cartons for fruit jellies" },
    display: { src: display, alt: "Open printed countertop display carton for chocolate and biscuits" },
    biscuits: { src: biscuits, alt: "Three stacked retail cartons for filled biscuits" },
    cookies: { src: cookies, alt: "Printed retail cartons for snacks and chocolate chip cookies" },
    supplements: { src: supplements, alt: "Orange cartons for vitamin C sachets" },
    babyCare: { src: babyCare, alt: "Printed carton for baby feeding accessories" },
    personalCare: { src: personalCare, alt: "Printed cartons for toothpaste, cream and soap" },
    stationery: { src: stationery, alt: "Retail cartons for pens and other stationery" },
    ledBulbs: { src: ledBulbs, alt: "Three retail cartons for LED light bulbs" },
    spices: { src: spices, alt: "Printed retail cartons for spice blends" },
  },
  machines: {
    fiveColourPress: { src: fiveColourPress, alt: "Heidelberg five-colour offset press" },
    gtoPress: { src: gtoPress, alt: "Heidelberg GTO-52 offset press" },
    twoColourPress: { src: twoColourPress, alt: "Heidelberg two-colour offset press" },
    bobstCutter: { src: bobstCutter, alt: "Bobst 102 automatic die-cutter" },
    cylinderCutter: { src: cylinderCutter, alt: "Heidelberg cylinder die-cutter", fit: "contain" },
    handFeedCutter: { src: handFeedCutter, alt: "Green hand-feed die-cutter" },
    pastingLine: { src: pastingLine, alt: "Full view of the first carton pasting machine" },
    pastingFeed: { src: pastingFeed, alt: "Carton blanks feeding into the second pasting machine" },
    pastingConveyor: { src: pastingConveyor, alt: "Conveyor and rollers on the third carton pasting machine" },
    polarCutter: { src: polarCutter, alt: "Polar paper cutter with cutting table and controls" },
    laminationMachine: { src: laminationMachine, alt: "Roll-fed lamination machine", fit: "contain" },
  },
};
