class newYorkReport {
    buildReport(): void{
        this.buildHeader();
        this.buildSummary();
        this.buildDataSection();
    }
    
    buildHeader() {
        console.log("New York Report Header");
    }
    buildSummary() {
        console.log("New York Report Header");
    }
    buildDataSection() {
        console.log("New York Report Header");
    }
}

const report = new newYorkReport();

const stateStrategy = (report: newYorkReport) => {
    report.buildReport();
}

stateStrategy(report);


