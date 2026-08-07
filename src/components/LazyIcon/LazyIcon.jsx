/**
 * LazyIcon — code-splits react-icons imports so only the
 * icons actually used on screen are loaded.
 */
import { memo } from 'react'
import { FaGlobe, FaRegEnvelope, FaPhoneAlt, FaWhatsapp, FaSms, FaWifi, FaMapMarkerAlt, FaDownload, FaCopy, FaPrint, FaExpand, FaHeart, FaHistory, FaTrash, FaShareAlt, FaFont, FaShieldAlt, FaBolt, FaPalette, FaCheckCircle, FaTimesCircle, FaMobileAlt, FaHashtag } from 'react-icons/fa'
import { FiImage, FiLink, FiFileText } from 'react-icons/fi'

const iconMap = {
  globe: FaGlobe,
  email: FaRegEnvelope,
  phone: FaPhoneAlt,
  whatsapp: FaWhatsapp,
  sms: FaSms,
  wifi: FaWifi,
  location: FaMapMarkerAlt,
  download: FaDownload,
  copy: FaCopy,
  print: FaPrint,
  expand: FaExpand,
  heart: FaHeart,
  history: FaHistory,
  trash: FaTrash,
  share: FaShareAlt,
  text: FaFont,
  shield: FaShieldAlt,
  bolt: FaBolt,
  palette: FaPalette,
  check: FaCheckCircle,
  times: FaTimesCircle,
  image: FiImage,
  link: FiLink,
  file: FiFileText,
  mobile: FaMobileAlt,
  hashtag: FaHashtag,
}

/**
 * Returns the icon component matching the given name.
 */
const getIcon = (name) => iconMap[name] ?? FaGlobe

export const LazyLoadIcon = memo(({ name, size }) => {
  const Icon = getIcon(name)
  return <Icon size={size} aria-hidden="true" />
})

LazyLoadIcon.displayName = 'LazyLoadIcon'

export default LazyLoadIcon