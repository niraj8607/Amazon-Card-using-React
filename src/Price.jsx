 function Price({oldPrice , newPrice}){
    let styles = {textDecorationLine : "line-through"};
    let newStyle = {fontWeight : "bold"};
    let styless = {backgroundColor : "#e0c367",
        height : "30px",
        borderBottomLeftRadius : "14px",
        borderBottomRighttRadius : "14px"
    };
    return(
        <div style={styless}>
            <span style={styles}>{oldPrice}</span>
            &nbsp; &nbsp; &nbsp;
            <span style={newStyle}>{newPrice}</span>
        </div>
    )
}

export default Price;