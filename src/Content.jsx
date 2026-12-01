// Maps a page key (from menuData / the URL hash) to its component.
import RetireAt59AndHalf from "./RetireAt59AndHalf.jsx";
import GolfFitness from "./GolfFitness.jsx";
import UnderConstruction from "./UnderConstruction.jsx";
import SSClaim from "./SSClaim.jsx";
import SSAmountCalculator from "./SSAmountCalculator.jsx";
import Introduction from "./Introduction.jsx";
import SSClaimCalculator from "./SSClaimCalculator.jsx";
import IRAStrategy from "./IRAStrategy.jsx";
import TaxCalculator from "./TaxCalculator.jsx";
import FocusWheel from "./FocusWheel.jsx";

const pages = {
  Introduction,
  RetireAt59AndHalf,
  GolfFitness,
  SSClaim,
  SSAmountCalculator,
  SSClaimCalculator,
  IRAStrategy,
  TaxCalculator,
  FocusWheel,
};

function Content({ name }) {
  const Page = pages[name] || UnderConstruction;
  return <Page />;
}

export default Content;
