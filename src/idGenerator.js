function createOrderIdGenerator() {

        let count = 8;

        
        return function () {
          count += 1;
          return "ORD-"+String (count).padStart(3,'0')

          
          
        };
      }

  const generateOrderId = createOrderIdGenerator();
  console.log(generateOrderId()); // Should print: ORD-001
  console.log(generateOrderId()); // Should print: ORD-002
  console.log(generateOrderId()); // Should print: ORD-003
