import React, { useContext } from 'react';
import './CSS/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item/Item'; // Make sure this path is correct

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className='shop-category'>
        <img src={props.banner} alt="" />
      <h1>{props.category.toUpperCase()} COLLECTION</h1>
      <div className="shop-category-products">
        {all_product
          .filter(product => product.category === props.category)
          .map(product => (
            <Item
              key={product.id}
              id={product.id}
              name={product.name}
              image={product.image}
              new_price={product.new_price}
              old_price={product.old_price}
            />
        ))}
      </div>
    </div>
  );
};

export default ShopCategory;
