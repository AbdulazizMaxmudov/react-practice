import React from "react";

// Higher Order Component
function withLogger<P extends object>(Wrapped: React.ComponentType<P>) {
  return function WithLogger(props: P) {
    console.log("Props:", props);
    return <Wrapped {...props} />;
  };
}

// Oddiy component
const Hello = ({ name }: { name: string }) => <h3>Hello, {name}</h3>;

// HOC bilan o‘ralgan component
const HelloWithLogger = withLogger(Hello);

export const HocComponent = () => {
  return <HelloWithLogger name="Abdulaziz" />;
};
