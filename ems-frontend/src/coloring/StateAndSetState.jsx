import React from "react";
class StateAndSetState extends React.Component{
    constructor(props){
        super(props);
        this.state={
            firstName:"krsna",
            Lastname:"Vasudev"
        }
    }
    Go(){
        this.setState({
            firstName:"Ram",
            Lastname:"Chandra"
        })
    }
    render(){
       return (
        <>
        <h1>Employee Details:</h1>
        <p>{this.state.firstName}</p>
        <p>{this.state.Lastname}</p>
        <button onClick={() => this.Go()}>UPDATE </button>
        </>
       )
    }
}
export default StateAndSetState;