// Tabler Icons (MIT), outline, 24px grid, 1.75 stroke (DESIGN.md Iconography).
// Icons are for actions and states only, never decoration.
import {
  IconAlertCircle,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconCircleCheck,
  IconClock,
  IconLock,
  IconMapPin,
  IconMenu2,
  IconPhone,
  IconX,
  type Icon as TablerIcon,
} from "@tabler/icons-react";

function make(Glyph: TablerIcon) {
  function Icon({ size = 24, className }: { size?: number; className?: string }) {
    return (
      <Glyph
        size={size}
        stroke={1.75}
        aria-hidden="true"
        focusable="false"
        className={className}
      />
    );
  }
  return Icon;
}

export const WhatsAppIcon = make(IconBrandWhatsapp);
export const PhoneIcon = make(IconPhone);
export const PinIcon = make(IconMapPin);
export const ClockIcon = make(IconClock);
export const MenuIcon = make(IconMenu2);
export const CloseIcon = make(IconX);
export const FacebookIcon = make(IconBrandFacebook);
export const InstagramIcon = make(IconBrandInstagram);
export const AlertIcon = make(IconAlertCircle);
export const LockIcon = make(IconLock);
export const CheckIcon = make(IconCircleCheck);
