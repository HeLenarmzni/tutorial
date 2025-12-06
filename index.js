const stopWatch = {
    start: function() {
        this.startTime = new Date();

    },

    stop: function() {
        this.stopTime = new Date();
    },

    duration: function() {
        return (this.stopTime - this.startTime)/1000;

    }
}