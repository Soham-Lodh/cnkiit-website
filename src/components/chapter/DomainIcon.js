import {
  FaCrown,
  FaCode,
  FaRobot,
  FaMobileScreen,
  FaShieldHalved,
  FaPaintbrush,
  FaTerminal,
  FaBullhorn,
  FaHandshake,
  FaUserShield,
  FaHashtag,
  FaCloud,
  FaPenNib,
} from "react-icons/fa6";
const icons = {
  FaCrown,
  FaCode,
  FaRobot,
  FaMobileScreen,
  FaShieldHalved,
  FaPaintbrush,
  FaTerminal,
  FaBullhorn,
  FaHandshake,
  FaUserShield,
  FaHashtag,
  FaCloud,
  FaPenNib,
};
export default function DomainIcon({ name }) {
  const Icon = icons[name] || FaCode;
  return <Icon aria-hidden="true" />;
}
