"use client";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
function Page() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [inputValues, setInputValues] = useState({
    productName: "",
    price: "",
    stock: "",
  });
  const handleInputValue = (e) => {
    const { name, value } = e.target;
    if (name === "productName") {
      setInputValues({ ...inputValues, productName: value });
    }
    if (name === "price") {
      setInputValues({ ...inputValues, price: value });
    }
    if (name === "stock") {
      setInputValues({ ...inputValues, stock: value });
    }
  };

  const addproducts = () => {
    if (inputValues.price === "") return;
    if (inputValues.productName === "") return;
    if (inputValues.stock === "") return;
    setProducts([
      ...products,
      {
        productName: inputValues.productName,
        price: inputValues.price,
        stock: inputValues.stock,
        id: Date.now(),
      },
    ]);
  };
  console.log();

  const addproducts2 = () => {
    if (inputValues.price === "") return;
    if (inputValues.productName === "") return;
    if (inputValues.stock === "") return;
    setCart([
      ...cart,
      {
        productName: inputValues.productName,
        price: inputValues.price,
        stock: inputValues.stock,
        id: Date.now(),
      },
    ]);
  };
  console.log(products);
  const deleteBtn = (productId) => {
    const filtered = products.filter((product) => {
      return product.id !== productId;
    });
    setProducts(filtered);
  };
  return (
    <div className="ml-7 mt-5 ">
      <div className="text-center text-2xl font-bold">Product Store</div>
      <div className="flex justify-center">
        <div className="w-[850px] h-[140px] bg-gray-200 rounded-sm p-4 mt-5 shadow-xl/20">
          <div className="font-bold text-2xl mb-3">Add Product</div>
          <div className="flex gap-6 ">
            <Input
              className="w-[270px] h-[37px] border-1 border-black"
              placeholder="Product Name"
              name="productName"
              value={inputValues.productName}
              onChange={(e) => handleInputValue(e)}
            />
            <Input
              className="w-[270px] h-[37px] border-1 border-black"
              placeholder="Price"
              name="price"
              value={inputValues.price}
              onChange={(e) => handleInputValue(e)}
            />
            <Input
              className="w-[270px] h-[37px] border-1 border-black"
              placeholder="Stock"
              name="stock"
              value={inputValues.stock}
              onChange={(e) => handleInputValue(e)}
            />
            <Button
              variant="outline"
              onClick={addproducts}
              className="bg-blue-400 text-white hover:bg-blue-700 hover:text-white"
            >
              Add
            </Button>
          </div>
        </div>
      </div>
      <div className="flex gap-20 justify-center mt-5">
        <div>
          <div>
            <div className="font-bold text-2xl">
              Products ({products.length})
            </div>
            {products.map((product, index) => {
              return (
                <div
                  key={index}
                  className="w-[400px] h-[110px] border-1 border-gray-800 rounded-sm pt-2 pl-2 mb-4 "
                >
                  <div className="flex gap-30">
                    <div className="text-2xl">{product?.productName}</div>
                    <div className="flex gap-3 ">
                      <Button className="text-blue-400 border border-blue-300 bg-white">
                        Edit
                      </Button>
                      <Button
                        onClick={() => deleteBtn(product.id)}
                        className="text-red-500 border border-red-500 bg-white"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                  <div className="flex ">
                    <div className="flex gap-1.5">
                      <div className="text-gray-500">${product?.price}</div>
                      <div>*</div>
                      <div className="text-gray-500">
                        Stock : {product?.stock}
                      </div>
                    </div>
                  </div>
                  <Button className="bg-green-400" onClick={addproducts2}>
                    Add to Cart
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <div className="font-bold text-2xl">Cart ( {cart.length} items)</div>
          <div className="border-1 border-black rounded-sm">
            {cart.map((product, index) => {
              return (
                <div key={index}>
                  <div className="flex gap-40 p-3 justify-between">
                    <div>
                      <div className="text-2xl">{product?.productName}</div>
                      <div className="text-gray-500">
                        ${product?.price} each
                      </div>
                    </div>
                    <div className="flex flex-row gap-3">
                      <Input
                        type="number"
                        className="w-[60px] h-[35px] border-1 border-black"
                      />
                      <div className="mt-2">${product.price}</div>
                    </div>
                  </div>
                  <div>
                    <hr className="border-t border-black mt-2 ml-4 mr-4"></hr>
                    <hr className="border-t border-black mt-2 ml-4 mr-4"></hr>
                  </div>
                  <div className="flex justify-between p-4">
                    <div className="font-bold">Total:</div>
                    <div className="font-bold"> ${product?.price}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
