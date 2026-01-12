import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";

export default function Checkout({ cart }) {
  const { control, register, handleSubmit, reset } = useForm({
    defaultValues: {
      items: [],
      address: ""
    }
  });

  const { fields } = useFieldArray({
    control,
    name: "items"
  });

  useEffect(() => {
    reset({
      items: cart.map(({ name, qty, price }) => ({ name, qty, price })),
      address: ""
    });
  }, [cart, reset]);

  const onSubmit = (data) => {
    console.log("Order placed:", data);
    alert("Order placed!");
  };

  return (
    <>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field, index) => (
          <div key={field.id}>
            {field.name} ({field.price}) × {field.qty}
          </div>
        ))}
        <textarea
          {...register("address")}
          placeholder="Shipping address"
          rows={3}
          style={{ width: "100%", marginTop: 10 }}
        />
        <button type="submit" style={{ marginTop: 10 }}>
          Place Order
        </button>
      </form>
    </>
  );
}
