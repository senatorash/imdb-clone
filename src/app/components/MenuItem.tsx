import Link from "next/link";

type MenuItemProps = {
  title: string;
  address: string;
  Icon: React.ElementType;
};

const MenuItem = ({ title, address, Icon }: MenuItemProps) => {
  return (
    <Link href={address} className="hover:text-amber-500">
      <Icon className="text-2xl sm:hidden" />
      <p className="uppercase hidden sm:inline">{title}</p>
    </Link>
  );
};

export default MenuItem;
