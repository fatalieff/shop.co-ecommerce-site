import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";

function BreadcrumbNav() {
  return (
    <div className="p-4">
      <Breadcrumb
        items={[
          {
            title: (
              <>
                <HomeOutlined /> <a href="/">Home</a>
              </>
            ),
          },
          { title: <a href="/cart">Cart</a> },
        ]}
      />
    </div>
  );
}

export default BreadcrumbNav;
