//make everything as constant  and user defined
var TrafficLight;
(function (TrafficLight) {
    TrafficLight["RED"] = "Stop";
    TrafficLight["YELLOW"] = "Wait";
    TrafficLight["GREEN"] = "Go";
})(TrafficLight || (TrafficLight = {}));
var signal = TrafficLight.GREEN;
console.log(signal);
