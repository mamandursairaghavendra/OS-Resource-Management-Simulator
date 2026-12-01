let cpuProcessCount = 1;

let blockCount = 1;

let memoryProcessCount = 1;

let performanceChart = null;

let performanceData = {
    cpu: [],
    memory: [],
    page: [],
    disk: []
};

function openModule(id) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove("active");

        });


    document
        .getElementById(id)
        .classList.add("active");


    window.scrollTo(0, 0);
}


function goHome() {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove("active");

        });


    document
        .getElementById("home")
        .classList.add("active");


    window.scrollTo(0, 0);
}

function addCPUProcess() {

    cpuProcessCount++;


    const table =
        document.getElementById(
            "cpuTable"
        );


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>
            P${cpuProcessCount}
        </td>

        <td>

            <input
                type="number"
                class="burst"
                min="1"
                placeholder="Enter burst time"
            >

        </td>

        <td>

            <input
                type="number"
                class="priority"
                min="1"
                placeholder="Enter priority"
            >

        </td>

    `;


    table.appendChild(row);
}


function removeCPUProcess() {

    const table =
        document.getElementById(
            "cpuTable"
        );


    if (table.rows.length > 1) {

        table.deleteRow(
            table.rows.length - 1
        );

        cpuProcessCount--;
    }
}


function getCPUProcesses() {

    const rows =
        document.querySelectorAll(
            "#cpuTable tr"
        );


    const processes = [];


    rows.forEach(
        (row, index) => {

            const burst =
                Number(
                    row.querySelector(
                        ".burst"
                    ).value
                );


            const priority =
                Number(
                    row.querySelector(
                        ".priority"
                    ).value
                );


            if (burst > 0) {

                processes.push({

                    name:
                        "P" +
                        (index + 1),

                    burst:
                        burst,

                    priority:
                        priority
                });
            }
        }
    );


    return processes;
}


function compareCPUAlgorithms() {

    const processes =
        getCPUProcesses();


    const quantum =
        Number(
            document.getElementById(
                "timeQuantum"
            ).value
        );


    if (processes.length === 0) {

        showError(
            "cpuResult",
            "Please enter burst time for the processes."
        );

        return;
    }


    if (
        !quantum ||
        quantum <= 0
    ) {

        showError(
            "cpuResult",
            "Please enter a valid Round Robin time quantum."
        );

        return;
    }


    const fcfs =
        simulateFCFS(processes);


    const sjf =
        simulateSJF(processes);


    const priority =
        simulatePriority(processes);


    const rr =
        simulateRoundRobin(
            processes,
            quantum
        );


    const results = [

        {
            algorithm:
                "FCFS",

            waiting:
                fcfs.waiting,

            turnaround:
                fcfs.turnaround
        },

        {
            algorithm:
                "SJF",

            waiting:
                sjf.waiting,

            turnaround:
                sjf.turnaround
        },

        {
            algorithm:
                "Priority",

            waiting:
                priority.waiting,

            turnaround:
                priority.turnaround
        },

        {
            algorithm:
                "Round Robin",

            waiting:
                rr.waiting,

            turnaround:
                rr.turnaround
        }

    ];


    results.sort(
        (a, b) =>
            a.waiting -
            b.waiting
    );


    const best =
        results[0];


    let html = `

        <div class="result-box">

            <h2>
                CPU Scheduling Comparison
            </h2>

            <table class="result-table">

                <tr>

                    <th>Rank</th>

                    <th>Algorithm</th>

                    <th>
                        Average Waiting Time
                    </th>

                    <th>
                        Average Turnaround Time
                    </th>

                </tr>

    `;


    results.forEach(
        (result, index) => {

            html += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${result.algorithm}
                    </td>

                    <td>
                        ${result.waiting.toFixed(2)}
                    </td>

                    <td>
                        ${result.turnaround.toFixed(2)}
                    </td>

                </tr>

            `;
        }
    );


    html += `

            </table>


            <div class="best-result">

                <h3>
                    🏆 Best Algorithm:
                    ${best.algorithm}
                </h3>

                <p>
                    Lowest Average Waiting Time:
                    <strong>
                        ${best.waiting.toFixed(2)}
                    </strong>
                </p>

                <p>
                    Average Turnaround Time:
                    <strong>
                        ${best.turnaround.toFixed(2)}
                    </strong>
                </p>

                <p>
                    The ranking is based primarily on
                    the lowest average waiting time.
                </p>

            </div>

        </div>

    `;


    document.getElementById(
        "cpuResult"
    ).innerHTML = html;


    performanceData.cpu =
        results;


    updatePerformanceChart();
}

function simulateFCFS(processes) {

    let time = 0;

    let totalWaiting = 0;

    let totalTurnaround = 0;


    processes.forEach(
        process => {

            const waiting =
                time;


            time +=
                process.burst;


            const turnaround =
                time;


            totalWaiting +=
                waiting;


            totalTurnaround +=
                turnaround;
        }
    );


    return {

        waiting:
            totalWaiting /
            processes.length,

        turnaround:
            totalTurnaround /
            processes.length
    };
}



function simulateSJF(processes) {

    const sorted =
        [...processes]
        .sort(
            (a, b) =>
                a.burst -
                b.burst
        );


    let time = 0;

    let totalWaiting = 0;

    let totalTurnaround = 0;


    sorted.forEach(
        process => {

            totalWaiting +=
                time;


            time +=
                process.burst;


            totalTurnaround +=
                time;
        }
    );


    return {

        waiting:
            totalWaiting /
            sorted.length,

        turnaround:
            totalTurnaround /
            sorted.length
    };
}

function simulatePriority(processes) {

    const sorted =
        [...processes]
        .sort(
            (a, b) =>
                a.priority -
                b.priority
        );


    let time = 0;

    let totalWaiting = 0;

    let totalTurnaround = 0;


    sorted.forEach(
        process => {

            totalWaiting +=
                time;


            time +=
                process.burst;


            totalTurnaround +=
                time;
        }
    );


    return {

        waiting:
            totalWaiting /
            sorted.length,

        turnaround:
            totalTurnaround /
            sorted.length
    };
}

function simulateRoundRobin(
    processes,
    quantum
) {

    const queue =
        processes.map(
            process => ({

                name:
                    process.name,

                burst:
                    process.burst,

                remaining:
                    process.burst
            })
        );


    const completion = {};

    let time = 0;


    while (
        queue.length > 0
    ) {

        const process =
            queue.shift();


        const execution =
            Math.min(
                quantum,
                process.remaining
            );


        time +=
            execution;


        process.remaining -=
            execution;


        if (
            process.remaining > 0
        ) {

            queue.push(
                process
            );

        } else {

            completion[
                process.name
            ] = time;
        }
    }


    let totalWaiting = 0;

    let totalTurnaround = 0;


    processes.forEach(
        process => {

            const turnaround =
                completion[
                    process.name
                ];


            const waiting =
                turnaround -
                process.burst;


            totalWaiting +=
                waiting;


            totalTurnaround +=
                turnaround;
        }
    );


    return {

        waiting:
            totalWaiting /
            processes.length,

        turnaround:
            totalTurnaround /
            processes.length
    };
}

function addBlock() {

    blockCount++;


    const table =
        document.getElementById(
            "blockTable"
        );


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>
            B${blockCount}
        </td>

        <td>

            <input
                type="number"
                class="block-size"
                min="1"
                placeholder="Enter block size"
            >

        </td>

    `;


    table.appendChild(row);
}


function removeBlock() {

    const table =
        document.getElementById(
            "blockTable"
        );


    if (
        table.rows.length > 1
    ) {

        table.deleteRow(
            table.rows.length - 1
        );

        blockCount--;
    }
}


function addMemoryProcess() {

    memoryProcessCount++;


    const table =
        document.getElementById(
            "memoryProcessTable"
        );


    const row =
        document.createElement("tr");


    row.innerHTML = `

        <td>
            M${memoryProcessCount}
        </td>

        <td>

            <input
                type="number"
                class="required-memory"
                min="1"
                placeholder="Enter required memory"
            >

        </td>

    `;


    table.appendChild(row);
}


function removeMemoryProcess() {

    const table =
        document.getElementById(
            "memoryProcessTable"
        );


    if (
        table.rows.length > 1
    ) {

        table.deleteRow(
            table.rows.length - 1
        );

        memoryProcessCount--;
    }
}

function getMemoryData() {

    const blockInputs =
        document.querySelectorAll(
            ".block-size"
        );


    const processInputs =
        document.querySelectorAll(
            ".required-memory"
        );


    const blocks = [];

    const processes = [];


    blockInputs.forEach(
        (input, index) => {

            const size =
                Number(input.value);


            if (size > 0) {

                blocks.push({

                    name:
                        "B" +
                        (index + 1),

                    size:
                        size
                });
            }
        }
    );


    processInputs.forEach(
        (input, index) => {

            const size =
                Number(input.value);


            if (size > 0) {

                processes.push({

                    name:
                        "M" +
                        (index + 1),

                    size:
                        size
                });
            }
        }
    );


    return {
        blocks,
        processes
    };
}


function memoryAlgorithm(
    blocks,
    processes,
    type
) {

    const memory =
        blocks.map(
            block => ({

                name:
                    block.name,

                size:
                    block.size,

                remaining:
                    block.size
            })
        );


    let allocated = 0;


    processes.forEach(
        process => {

            let index = -1;


            for (
                let i = 0;
                i < memory.length;
                i++
            ) {

                if (
                    memory[i].remaining >=
                    process.size
                ) {

                    if (
                        type === "first"
                    ) {

                        index = i;

                        break;
                    }


                    if (
                        type === "best" &&
                        (
                            index === -1 ||
                            memory[i].remaining <
                            memory[index].remaining
                        )
                    ) {

                        index = i;
                    }


                    if (
                        type === "worst" &&
                        (
                            index === -1 ||
                            memory[i].remaining >
                            memory[index].remaining
                        )
                    ) {

                        index = i;
                    }
                }
            }


            if (index !== -1) {

                memory[index].remaining -=
                    process.size;

                allocated++;
            }
        }
    );


    const total =
        blocks.reduce(
            (sum, block) =>
                sum + block.size,
            0
        );


    const remaining =
        memory.reduce(
            (sum, block) =>
                sum + block.remaining,
            0
        );


    const utilization =
        (
            (total - remaining) /
            total
        ) * 100;


    return {

        allocated,
        utilization
    };
}


function compareMemoryAlgorithms() {

    const data =
        getMemoryData();


    if (
        data.blocks.length === 0
    ) {

        showError(
            "memoryResult",
            "Please enter at least one memory block."
        );

        return;
    }


    if (
        data.processes.length === 0
    ) {

        showError(
            "memoryResult",
            "Please enter at least one process."
        );

        return;
    }


    const results = [

        {
            algorithm:
                "First Fit",

            ...memoryAlgorithm(
                data.blocks,
                data.processes,
                "first"
            )
        },

        {
            algorithm:
                "Best Fit",

            ...memoryAlgorithm(
                data.blocks,
                data.processes,
                "best"
            )
        },

        {
            algorithm:
                "Worst Fit",

            ...memoryAlgorithm(
                data.blocks,
                data.processes,
                "worst"
            )
        }

    ];


    results.sort(
        (a, b) =>
            b.allocated -
            a.allocated
    );


    const best =
        results[0];


    let html = `

        <div class="result-box">

            <h2>
                Memory Management Comparison
            </h2>

            <table class="result-table">

                <tr>

                    <th>Rank</th>

                    <th>Algorithm</th>

                    <th>
                        Processes Allocated
                    </th>

                    <th>
                        Memory Utilization
                    </th>

                </tr>

    `;


    results.forEach(
        (result, index) => {

            html += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${result.algorithm}
                    </td>

                    <td>
                        ${result.allocated}
                    </td>

                    <td>
                        ${result.utilization.toFixed(2)}%
                    </td>

                </tr>

            `;
        }
    );


    html += `

            </table>


            <div class="best-result">

                <h3>
                    🏆 Best Algorithm:
                    ${best.algorithm}
                </h3>

                <p>
                    Processes Allocated:
                    ${best.allocated}
                </p>

                <p>
                    Memory Utilization:
                    ${best.utilization.toFixed(2)}%
                </p>

            </div>

        </div>

    `;


    document.getElementById(
        "memoryResult"
    ).innerHTML =
        html;


    performanceData.memory =
        results;


    updatePerformanceChart();
}

function getPages() {

    const input =
        document.getElementById(
            "referenceString"
        ).value.trim();


    if (!input) {

        return [];
    }


    return input
        .split(/\s+/)
        .map(Number)
        .filter(
            number =>
                !isNaN(number)
        );
}


function fifo(
    pages,
    frameCount
) {

    const frames = [];

    let pointer = 0;

    let faults = 0;


    pages.forEach(
        page => {

            if (
                !frames.includes(page)
            ) {

                faults++;


                if (
                    frames.length <
                    frameCount
                ) {

                    frames.push(page);

                } else {

                    frames[pointer] =
                        page;

                    pointer =
                        (
                            pointer + 1
                        ) %
                        frameCount;
                }
            }
        }
    );


    return faults;
}


function lru(
    pages,
    frameCount
) {

    const frames = [];

    let faults = 0;


    pages.forEach(
        page => {

            const index =
                frames.indexOf(
                    page
                );


            if (
                index !== -1
            ) {

                frames.splice(
                    index,
                    1
                );

                frames.push(page);

            } else {

                faults++;


                if (
                    frames.length >=
                    frameCount
                ) {

                    frames.shift();
                }


                frames.push(page);
            }
        }
    );


    return faults;
}


function optimal(
    pages,
    frameCount
) {

    const frames = [];

    let faults = 0;


    for (
        let i = 0;
        i < pages.length;
        i++
    ) {

        const page =
            pages[i];


        if (
            frames.includes(page)
        ) {

            continue;
        }


        faults++;


        if (
            frames.length <
            frameCount
        ) {

            frames.push(page);

        } else {

            let replaceIndex = 0;

            let farthest = -1;


            for (
                let j = 0;
                j < frames.length;
                j++
            ) {

                const nextUse =
                    pages
                    .slice(i + 1)
                    .indexOf(
                        frames[j]
                    );


                if (
                    nextUse === -1
                ) {

                    replaceIndex =
                        j;

                    break;
                }


                if (
                    nextUse >
                    farthest
                ) {

                    farthest =
                        nextUse;

                    replaceIndex =
                        j;
                }
            }


            frames[
                replaceIndex
            ] = page;
        }
    }


    return faults;
}


function comparePageAlgorithms() {

    const pages =
        getPages();


    const frames =
        Number(
            document.getElementById(
                "frameCount"
            ).value
        );


    if (
        pages.length === 0
    ) {

        showError(
            "pageResult",
            "Please enter a reference string."
        );

        return;
    }


    if (
        !frames ||
        frames <= 0
    ) {

        showError(
            "pageResult",
            "Please enter the number of frames."
        );

        return;
    }


    const results = [

        {
            algorithm:
                "FIFO",

            faults:
                fifo(
                    pages,
                    frames
                )
        },

        {
            algorithm:
                "LRU",

            faults:
                lru(
                    pages,
                    frames
                )
        },

        {
            algorithm:
                "Optimal",

            faults:
                optimal(
                    pages,
                    frames
                )
        }

    ];


    results.sort(
        (a, b) =>
            a.faults -
            b.faults
    );


    const best =
        results[0];


    let html = `

        <div class="result-box">

            <h2>
                Page Replacement Comparison
            </h2>

            <table class="result-table">

                <tr>

                    <th>Rank</th>

                    <th>Algorithm</th>

                    <th>Page Faults</th>

                    <th>Page Hits</th>

                </tr>

    `;


    results.forEach(
        (result, index) => {

            html += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${result.algorithm}
                    </td>

                    <td>
                        ${result.faults}
                    </td>

                    <td>
                        ${pages.length - result.faults}
                    </td>

                </tr>

            `;
        }
    );


    html += `

            </table>


            <div class="best-result">

                <h3>
                    🏆 Best Algorithm:
                    ${best.algorithm}
                </h3>

                <p>
                    Lowest Page Faults:
                    ${best.faults}
                </p>

            </div>

        </div>

    `;


    document.getElementById(
        "pageResult"
    ).innerHTML =
        html;


    performanceData.page =
        results;


    updatePerformanceChart();
}

function getDiskData() {

    const requestInput =
        document.getElementById(
            "diskRequests"
        ).value.trim();


    const requests =
        requestInput
            .split(/\s+/)
            .map(Number)
            .filter(
                number =>
                    !isNaN(number)
            );


    const head =
        Number(
            document.getElementById(
                "headPosition"
            ).value
        );


    const size =
        Number(
            document.getElementById(
                "diskSize"
            ).value
        );


    const direction =
        document.getElementById(
            "diskDirection"
        ).value;


    return {
        requests,
        head,
        size,
        direction
    };
}


function diskFCFS(
    requests,
    head
) {

    let current =
        head;

    let movement = 0;


    requests.forEach(
        request => {

            movement +=
                Math.abs(
                    current -
                    request
                );


            current =
                request;
        }
    );


    return movement;
}


function diskSSTF(
    requests,
    head
) {

    const remaining =
        [...requests];


    let current =
        head;

    let movement = 0;


    while (
        remaining.length > 0
    ) {

        let closestIndex = 0;

        let closestDistance =
            Math.abs(
                current -
                remaining[0]
            );


        for (
            let i = 1;
            i < remaining.length;
            i++
        ) {

            const distance =
                Math.abs(
                    current -
                    remaining[i]
                );


            if (
                distance <
                closestDistance
            ) {

                closestDistance =
                    distance;

                closestIndex =
                    i;
            }
        }


        const next =
            remaining[
                closestIndex
            ];


        movement +=
            Math.abs(
                current -
                next
            );


        current =
            next;


        remaining.splice(
            closestIndex,
            1
        );
    }


    return movement;
}


function diskSCAN(
    requests,
    head,
    size,
    direction
) {

    const left =
        requests
            .filter(
                request =>
                    request < head
            )
            .sort(
                (a, b) =>
                    b - a
            );


    const right =
        requests
            .filter(
                request =>
                    request >= head
            )
            .sort(
                (a, b) =>
                    a - b
            );


    let current =
        head;

    let movement = 0;


    if (
        direction === "right"
    ) {

        right.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );


        if (
            current !==
            size - 1
        ) {

            movement +=
                Math.abs(
                    current -
                    (size - 1)
                );

            current =
                size - 1;
        }


        left.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );

    } else {

        left.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );


        if (
            current !== 0
        ) {

            movement +=
                current;

            current = 0;
        }


        right.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );
    }


    return movement;
}


function diskCSCAN(
    requests,
    head,
    size,
    direction
) {

    const left =
        requests
            .filter(
                request =>
                    request < head
            )
            .sort(
                (a, b) =>
                    a - b
            );


    const right =
        requests
            .filter(
                request =>
                    request >= head
            )
            .sort(
                (a, b) =>
                    a - b
            );


    let current =
        head;

    let movement = 0;


    if (
        direction === "right"
    ) {

        right.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );


        movement +=
            Math.abs(
                current -
                (size - 1)
            );


        current =
            size - 1;


        movement +=
            size - 1;


        current = 0;


        left.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );

    } else {

        left.reverse();


        left.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );


        movement +=
            current;


        current = 0;


        movement +=
            size - 1;


        current =
            size - 1;


        right.reverse();


        right.forEach(
            request => {

                movement +=
                    Math.abs(
                        current -
                        request
                    );

                current =
                    request;
            }
        );
    }


    return movement;
}


function compareDiskAlgorithms() {

    const data =
        getDiskData();


    if (
        data.requests.length === 0
    ) {

        showError(
            "diskResult",
            "Please enter disk requests."
        );

        return;
    }


    if (
        !Number.isInteger(data.head) ||
        data.head < 0
    ) {

        showError(
            "diskResult",
            "Please enter a valid initial head position."
        );

        return;
    }


    if (
        !data.size ||
        data.size <= 0
    ) {

        showError(
            "diskResult",
            "Please enter a valid disk size."
        );

        return;
    }


    if (
        data.head >= data.size
    ) {

        showError(
            "diskResult",
            "Head position must be smaller than disk size."
        );

        return;
    }


    if (
        data.direction === ""
    ) {

        showError(
            "diskResult",
            "Please select a direction."
        );

        return;
    }


    for (
        const request of data.requests
    ) {

        if (
            request < 0 ||
            request >= data.size
        ) {

            showError(
                "diskResult",
                "Disk requests must be within the disk range."
            );

            return;
        }
    }


    const results = [

        {
            algorithm:
                "FCFS",

            movement:
                diskFCFS(
                    data.requests,
                    data.head
                )
        },

        {
            algorithm:
                "SSTF",

            movement:
                diskSSTF(
                    data.requests,
                    data.head
                )
        },

        {
            algorithm:
                "SCAN",

            movement:
                diskSCAN(
                    data.requests,
                    data.head,
                    data.size,
                    data.direction
                )
        },

        {
            algorithm:
                "C-SCAN",

            movement:
                diskCSCAN(
                    data.requests,
                    data.head,
                    data.size,
                    data.direction
                )
        }

    ];


    results.sort(
        (a, b) =>
            a.movement -
            b.movement
    );


    const best =
        results[0];


    let html = `

        <div class="result-box">

            <h2>
                Disk Scheduling Comparison
            </h2>

            <table class="result-table">

                <tr>

                    <th>Rank</th>

                    <th>Algorithm</th>

                    <th>
                        Total Head Movement
                    </th>

                </tr>

    `;


    results.forEach(
        (result, index) => {

            html += `

                <tr>

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${result.algorithm}
                    </td>

                    <td>
                        ${result.movement}
                    </td>

                </tr>

            `;
        }
    );


    html += `

            </table>


            <div class="best-result">

                <h3>
                    🏆 Best Algorithm:
                    ${best.algorithm}
                </h3>

                <p>
                    Lowest Head Movement:
                    ${best.movement}
                    cylinders
                </p>

            </div>

        </div>

    `;


    document.getElementById(
        "diskResult"
    ).innerHTML =
        html;


    performanceData.disk =
        results;


    updatePerformanceChart();
}

function updatePerformanceChart() {

    const canvas =
        document.getElementById(
            "performanceChart"
        );


    if (!canvas) {
        return;
    }


    if (performanceChart) {

        performanceChart.destroy();
    }


    const labels = [];

    const values = [];


    performanceData.cpu.forEach(
        result => {

            labels.push(
                "CPU - " +
                result.algorithm
            );

            values.push(
                result.waiting
            );
        }
    );


    performanceData.page.forEach(
        result => {

            labels.push(
                "Page - " +
                result.algorithm
            );

            values.push(
                result.faults
            );
        }
    );


    performanceData.disk.forEach(
        result => {

            labels.push(
                "Disk - " +
                result.algorithm
            );

            values.push(
                result.movement
            );
        }
    );


    if (
        labels.length === 0
    ) {

        return;
    }


    performanceChart =
        new Chart(
            canvas,
            {

                type: "bar",

                data: {

                    labels: labels,

                    datasets: [

                        {
                            label:
                                "Performance Value",

                            data:
                                values
                        }

                    ]

                },

                options: {

                    responsive: true,

                    scales: {

                        y: {

                            beginAtZero: true

                        }

                    }

                }

            }
        );


    updatePerformanceSummary();
}


function updatePerformanceSummary() {

    const container =
        document.getElementById(
            "performanceSummary"
        );


    let html = "";


    if (
        performanceData.cpu.length > 0
    ) {

        html += `

            <div class="best-result">

                <h3>
                    CPU Best:
                    ${performanceData.cpu[0].algorithm}
                </h3>

                <p>
                    Average Waiting Time:
                    ${performanceData.cpu[0].waiting.toFixed(2)}
                </p>

            </div>

        `;
    }


    if (
        performanceData.page.length > 0
    ) {

        html += `

            <div class="best-result">

                <h3>
                    Page Replacement Best:
                    ${performanceData.page[0].algorithm}
                </h3>

                <p>
                    Page Faults:
                    ${performanceData.page[0].faults}
                </p>

            </div>

        `;
    }


    if (
        performanceData.disk.length > 0
    ) {

        html += `

            <div class="best-result">

                <h3>
                    Disk Scheduling Best:
                    ${performanceData.disk[0].algorithm}
                </h3>

                <p>
                    Head Movement:
                    ${performanceData.disk[0].movement}
                </p>

            </div>

        `;
    }


    if (!html) {

        html = `

            <p class="empty-message">
                Run a comparison to see performance data.
            </p>

        `;
    }


    container.innerHTML =
        html;
}


/* =========================
   CLEAR FUNCTIONS
========================= */

function clearCPU() {

    document.getElementById(
        "cpuResult"
    ).innerHTML = "";
}


function clearMemory() {

    document.getElementById(
        "memoryResult"
    ).innerHTML = "";
}


function clearPage() {

    document.getElementById(
        "pageResult"
    ).innerHTML = "";
}


function clearDisk() {

    document.getElementById(
        "diskResult"
    ).innerHTML = "";
}


/* =========================
   ERROR
========================= */

function showError(
    elementId,
    message
) {

    document.getElementById(
        elementId
    ).innerHTML = `

        <p class="error">
            ${message}
        </p>

    `;
}