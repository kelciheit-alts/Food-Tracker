class Goal {
    constructor(id, user_id, maxCalories, maxProtein, maxCarbs,  maxFat, maxSodium, maxSugar) {
        this.id = id;
        this.user_id = user_id;
        this.maxCalories = maxCalories;
        this.maxProtein = maxProtein;
        this.maxCarbs = maxCarbs;
        this.maxFat = maxFat;
        this.maxSodium = maxSodium;
        this.maxSugar = maxSugar;
    }
}
module.exports = Goal;