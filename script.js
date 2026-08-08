function calculateTiles() {
    const roomLength = parseFloat(document.getElementById("roomLength").value);
    const roomWidth = parseFloat(document.getElementById("roomWidth").value);
    const tileLength = parseFloat(document.getElementById("tileLength").value);
    const tileWidth = parseFloat(document.getElementById("tileWidth").value);
    const boxArea = parseFloat(document.getElementById("boxArea").value);
    const pricePerBox = parseFloat(document.getElementById("pricePerBox").value);
    const waste = parseFloat(document.getElementById("waste").value);

    const results = document.getElementById("results");

    if (
        isNaN(roomLength) || isNaN(roomWidth) ||
        isNaN(tileLength) || isNaN(tileWidth) ||
        isNaN(boxArea) || isNaN(pricePerBox)
    ) {
        results.innerHTML = `
            <p class="error">Please fill in all fields before calculating.</p>
        `;
        return;
    }

    if (
        roomLength <= 0 || roomWidth <= 0 ||
        tileLength <= 0 || tileWidth <= 0 ||
        boxArea <= 0 || pricePerBox < 0
    ) {
        results.innerHTML = `
            <p class="error">Please enter valid positive numbers.</p>
        `;
        return;
    }

    const roomArea = roomLength * roomWidth;
    const totalArea = roomArea + (roomArea * waste / 100);

    const tileArea = (tileLength / 100) * (tileWidth / 100);

    const tilesNeeded = Math.ceil(totalArea / tileArea);
    const boxesNeeded = Math.ceil(totalArea / boxArea);
    const totalCost = boxesNeeded * pricePerBox;

    results.innerHTML = `
        <div class="result-grid">

        <div class="result-item">
        <span>Area without waste</span>
        <strong>${roomArea.toFixed(2)} m²</strong>
        </div>

        <div class="result-item">
        <span>Area with ${waste}% waste</span>
        <strong>${totalArea.toFixed(2)} m²</strong>
        </div>

        <div class="result-item">
        <span>Tiles Needed</span>
        <strong>${tilesNeeded}</strong>
        </div>

        <div class="result-item">
        <span>Boxes Needed</span>
        <strong>${boxesNeeded}</strong>
        </div>

        <div class="result-item full-width">
        <span>Estimated Cost</span>
        <strong>£${totalCost.toFixed(2)}</strong>
        </div>

        </div>
    `;
}

function resetCalculator() {
    document.getElementById("roomLength").value = "";
    document.getElementById("roomWidth").value = "";
    document.getElementById("tileLength").value = "";
    document.getElementById("tileWidth").value = "";
    document.getElementById("tilesPerBox").value = "";
    document.getElementById("pricePerBox").value = "";
    document.getElementById("waste").value = "10";
    document.getElementById("results").innerHTML = "";
}

function updateWasteByPattern() {
    const patternWaste = document.getElementById("pattern").value;
    document.getElementById("waste").value = patternWaste;
}

function showCalculator(type) {

    document.getElementById("tileCalculator").style.display = "none";
    document.getElementById("paintCalculator").style.display = "none";
    document.getElementById("concreteCalculator").style.display = "none";

    document.querySelectorAll(".tool-card").forEach(card => {
        card.classList.remove("active");
    });

    if (type === "tile") {
        document.getElementById("tileCalculator").style.display = "block";
        document.querySelectorAll(".tool-card")[0].classList.add("active");
    }

    if (type === "paint") {
        document.getElementById("paintCalculator").style.display = "block";
        document.querySelectorAll(".tool-card")[1].classList.add("active");
    }

    if (type === "concrete") {
        document.getElementById("concreteCalculator").style.display = "block";
        document.querySelectorAll(".tool-card")[2].classList.add("active");
    }

}

function calculatePaint() {
    const wallLength = parseFloat(document.getElementById("wallLength").value);
    const wallHeight = parseFloat(document.getElementById("wallHeight").value);
    const numberOfWalls = parseInt(document.getElementById("numberOfWalls").value);
    const doors = parseInt(document.getElementById("doors").value) || 0;
    const windows = parseInt(document.getElementById("windows").value) || 0;
    const coats = parseInt(document.getElementById("coats").value);
    const coverage = parseFloat(document.getElementById("coverage").value);
    const tinSize = parseFloat(document.getElementById("tinSize").value);
    const paintPrice = parseFloat(document.getElementById("paintPrice").value);

    if (
        !wallLength ||
        !wallHeight ||
        !numberOfWalls ||
        !coats ||
        !coverage ||
        !tinSize ||
        !paintPrice
    ) {
        document.getElementById("paintResults").innerHTML = `
            <div class="error-message">
                Please complete all required fields with valid values.
            </div>
        `;
        return;
    }

    const grossWallArea = wallLength * wallHeight * numberOfWalls;
    const doorsArea = doors * 2;
    const windowsArea = windows * 1.5;
    const netWallArea = Math.max(grossWallArea - doorsArea - windowsArea, 0);
    const totalPaintArea = netWallArea * coats;
    const litresRequired = totalPaintArea / coverage;
    const tinsRequired = Math.ceil(litresRequired / tinSize);
    const paintPurchased = tinsRequired * tinSize;
    const paintRemaining = paintPurchased - litresRequired;
    const totalPaintCost = tinsRequired * paintPrice;

    document.getElementById("paintResults").innerHTML = `
        <div class="result-grid">

            <div class="result-item">
                <span>Net Wall Area</span>
                <strong>${netWallArea.toFixed(2)} m²</strong>
            </div>

            <div class="result-item">
                <span>Total Area with Coats</span>
                <strong>${totalPaintArea.toFixed(2)} m²</strong>
            </div>

            <div class="result-item">
                <span>Paint Required</span>
                <strong>${litresRequired.toFixed(2)} L</strong>
            </div>

            <div class="result-item">
                <span>Recommended Tins</span>
                <strong>${tinsRequired} × ${tinSize} L</strong>
            </div>

            <div class="result-item">
                <span>Paint Remaining</span>
                <strong>${paintRemaining.toFixed(2)} L</strong>
            </div>

            <div class="result-item">
                <span>Estimated Cost</span>
                <strong>£${totalPaintCost.toFixed(2)}</strong>
            </div>

        </div>

        <div class="recommendation">
            <strong>Recommendation</strong>
            <p>
                You should buy ${tinsRequired} tin${tinsRequired === 1 ? "" : "s"}
                of ${tinSize} L paint.
            </p>
        </div>
    `;
}

function resetPaintCalculator() {
    document.getElementById("wallLength").value = "";
    document.getElementById("wallHeight").value = "";
    document.getElementById("numberOfWalls").value = "";
    document.getElementById("doors").value = "";
    document.getElementById("windows").value = "";
    document.getElementById("coats").value = "";
    document.getElementById("coverage").value = "";
    document.getElementById("tinSize").value = "";
    document.getElementById("paintPrice").value = "";
    document.getElementById("paintResults").innerHTML = "";
}

function calculateConcrete() {

    const method = document.getElementById("concreteMethod").value;

    const length = parseFloat(document.getElementById("concreteLength").value);
    const width = parseFloat(document.getElementById("concreteWidth").value);
    const depth = parseFloat(document.getElementById("concreteDepth").value) / 100;
    const waste = parseFloat(document.getElementById("concreteWaste").value);

    if (!length || !width || !depth) {
        document.getElementById("concreteResults").innerHTML =
            `<div class="error-message">
                Please complete all required fields.
            </div>`;
        return;
    }

    const volume = length * width * depth;
    const concreteRequired = volume * (1 + waste / 100);

    if (method === "ready") {

        const pricePerM3 = parseFloat(document.getElementById("pricePerM3").value);

        if (!pricePerM3) {
            document.getElementById("concreteResults").innerHTML =
                `<div class="error-message">
                    Please enter the concrete price.
                </div>`;
            return;
        }

        const estimatedCost = concreteRequired * pricePerM3;

        document.getElementById("concreteResults").innerHTML = `
            <div class="result-grid">

                <div class="result-item">
                    <span>Concrete Volume</span>
                    <strong>${volume.toFixed(2)} m³</strong>
                </div>

                <div class="result-item">
                    <span>Concrete Required</span>
                    <strong>${concreteRequired.toFixed(2)} m³</strong>
                </div>

                <div class="result-item">
                    <span>Estimated Cost</span>
                    <strong>£${estimatedCost.toFixed(2)}</strong>
                </div>

            </div>

            <div class="recommendation">
                <strong>Recommendation</strong>
                <p>
                    Order approximately
                    <strong>${Math.ceil(concreteRequired * 10) / 10} m³</strong>
                    of ready-mix concrete.
                </p>
            </div>
        `;

    }

    else {

        const yieldPerBag = parseFloat(document.getElementById("yieldPerBag").value);
        const pricePerBag = parseFloat(document.getElementById("pricePerBag").value);

        if (!yieldPerBag || !pricePerBag) {
            document.getElementById("concreteResults").innerHTML =
                `<div class="error-message">
                    Please complete all bag information.
                </div>`;
            return;
        }

        const bagsRequired = Math.ceil(concreteRequired / yieldPerBag);
        const totalConcrete = bagsRequired * yieldPerBag;
        const remainingConcrete = Math.max(0, totalConcrete - concreteRequired);
        const estimatedCost = bagsRequired * pricePerBag;

        document.getElementById("concreteResults").innerHTML = `
            <div class="result-grid">

                <div class="result-item">
                    <span>Concrete Volume</span>
                    <strong>${volume.toFixed(2)} m³</strong>
                </div>

                <div class="result-item">
                    <span>Concrete Required</span>
                    <strong>${concreteRequired.toFixed(2)} m³</strong>
                </div>

                <div class="result-item">
                    <span>Bags Required</span>
                    <strong>${bagsRequired}</strong>
                </div>

                <div class="result-item">
                    <span>Estimated Cost</span>
                    <strong>£${estimatedCost.toFixed(2)}</strong>
                </div>

                <div class="result-item">
                    <span>Remaining Concrete</span>
                    <strong>${remainingConcrete.toFixed(3)} m³</strong>
                </div>

            </div>

            <div class="recommendation">
                <strong>Recommendation</strong>
               <p>
                    Buy <strong>${bagsRequired} × ${document.getElementById("bagWeight").value} kg bags</strong>
                    of concrete.
                </p>
            </div>
        `;

    }

}

function resetConcreteCalculator() {

    document.getElementById("concreteLength").value = "";
    document.getElementById("concreteWidth").value = "";
    document.getElementById("concreteDepth").value = "";
    document.getElementById("concreteWaste").value = "0";

    document.getElementById("pricePerM3").value = "";

    document.getElementById("yieldPerBag").value = "0.012";
    document.getElementById("pricePerBag").value = "";

    document.getElementById("bagWeight").selectedIndex = 1;

    document.getElementById("concreteResults").innerHTML = "";

}

document.getElementById("concreteMethod").addEventListener("change", function(){

    if(this.value==="ready"){

        document.getElementById("readyMixFields").style.display="grid";
        document.getElementById("bagFields").style.display="none";

    }else{

        document.getElementById("readyMixFields").style.display="none";
        document.getElementById("bagFields").style.display="grid";

    }

});

const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", this.checked);
});