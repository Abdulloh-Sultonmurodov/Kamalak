import React from "react";
import {
  ProductOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Menu } from "antd";
import { Link } from "react-router-dom";

type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = [
  {
    key: "1",
    icon: <ProductOutlined className="!text-[20px]" />,
    label: <Link to={"/products"}>Products</Link>,
  },
  {
    key: "2",
    icon: <UserOutlined className="!text-[20px]" />,
    label: <Link to={"/users"}>Users</Link>,
  },
  {
    key: "3",
    icon: <ShoppingCartOutlined className="!text-[20px]" />,
    label: <Link to={"/cart"}>Cart</Link>,
  },
];

const MenuCustom: React.FC = () => {
  return (
    <div style={{ width: "20%", height: "100vh", background: "#01152a" }}>
      <div className="border-b-[1px] text-white border-white p-5 flex items-center gap-5">
        <UserSwitchOutlined className="!text-[25px]" />
        <h2 className="font-bold text-white text-[25px]">Kamalak</h2>
      </div>
      <Menu className="h-[100%]" mode="inline" theme="dark" items={items} />
    </div>
  );
};

export default MenuCustom;
