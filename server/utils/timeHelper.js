    // getting the current time  , but in unix time format.  using this way becuase diffrent countries have diffrent time zones , hence a number string 
   
   module.exports={
    unixTimestamp: function () {
        var time = Date.now();
        var n = time / 1000;
        return (time = Math.floor(n));
    }
}