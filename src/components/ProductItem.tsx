import { type FC } from "react";
import { Button, Card } from "antd";
import type { ProductType } from "../pages/Products";
import { DeleteOutlined, ShoppingCartOutlined } from "@ant-design/icons";

const { Meta } = Card;

const ProductItem: FC<{ item: ProductType }> = ({ item }) => (
  <Card
    hoverable
    style={{ width: 240 }}
    cover={
      <img
        className="w-[300px] h-[200px] object-contain"
        alt="Product images"
        src={item.image}
      />
    }
  >
    <Meta
      title={item.title}
      description={<p className="line-clamp-3">{item.description}</p>}
    />
    <div className="mt-3 flex justify-between">
      <Button
        className="w-[50%] !bg-yellow-700"
        size="large"
        type="primary"
        icon={<ShoppingCartOutlined />}
      ></Button>
      <Button
        className="w-[50%] !bg-red-700"
        size="large"
        type="primary"
        icon={<DeleteOutlined />}
      ></Button>
    </div>
  </Card>
);

export default ProductItem;
