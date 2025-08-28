exports.fibonacci = function(n) {
    if(Math.sign(n) == -1) {
        return undefined;
    }
    if(n==0 || n==1)
        return n;
    return this.fibonacci(n-1) + this.fibonacci(n-2);
}