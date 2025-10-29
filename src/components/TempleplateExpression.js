const TempleteExpression = () => {
    const name = "Vitazzz";
    const data = {
        age: 19,
        city: "BigMatoCity"
    };
    return (
        <div>
            <h2>Hello, {name}!</h2>
            <p>Age: {data.age}</p>
            <p>City: {data.city}</p>
        </div>
    );
}
export default TempleteExpression;