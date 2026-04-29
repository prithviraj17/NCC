// Add openLink function to handle URL opening
window.openLink = function (url) {
    window.open(url, '_blank');
};

// Add function to show/hide Smart Drill links with scrolling capability
window.showSmartDrillLinks = function (element) {
    // Check if sub-options already exist
    const existingSubOptions = element.parentNode.querySelectorAll('.sub-dropdown-option');
    const existingScrollContainer = element.parentNode.querySelector('.smart-drill-scroll-container');

    if (existingScrollContainer) {
        // Hide the scroll container and any sub-options
        existingScrollContainer.remove();
        console.log('Hiding Smart Drill scroll container');
    } else {
        // Hide any existing sub-options before showing scroll container
        existingSubOptions.forEach(option => option.remove());

        // Create scroll container with all the links
        const scrollContainerHtml = `
            <div class="smart-drill-scroll-container">
                <div class="smart-drill-scroll-content">
                    <div class="scroll-item" onclick="openLink('https://youtu.be/wyhYjlUlDIw?si=d_da_UeB0ITstHLE')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2017</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/vzRH_aN5gGM?si=c2ML2J8_TuKKsGGL')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2018</strong>
                    </div>
                     <div class="scroll-item" onclick="openLink('https://youtu.be/Th2CUA_ncns?si=w7S213USIfiQt4dF')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Republic Day-2019</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/01kxi0PcKNA?si=3VgWMkMvTY9Qy7-B')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2019</strong>
                    </div>
                   
                    <div class="scroll-item" onclick="openLink('https://youtu.be/M3NfBhruY2U?si=bbRsnbbiktisrzPp')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Republic Day-2020</strong>
                    </div>
                                
                    <div class="scroll-item" onclick="openLink('https://youtu.be/37RDPhRaMIE?si=cRn4P2OMWyGD5evq')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2022</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/I-uKcx5wyS8?si=kRuLc0ZcSsboQNY6')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Republic Day-2023</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/rlYal-Hf_h4?si=ZxgNjWEMX7HN9_Bz')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2023</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/qP6ig46voFE?si=300M2bxi3VDInQR8')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Republic Day-2024</strong>
                    </div>
                    
                    <div class="scroll-item" onclick="openLink('https://youtu.be/JldCdcZ_kSc?si=Qpozqu7tGmq92otG')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2024</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/3dDHn05P1sw?si=fFQhzIz-Gs531rdl')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Republic Day-2025</strong>
                    </div>
                    <div class="scroll-item" onclick="openLink('https://youtu.be/IKcGbPErfc0?si=w-k8Lkgt1HsPIx9z')" ontouchstart="this.style.backgroundColor='#bbdefb'" ontouchend="this.style.backgroundColor=''" >
                        <strong>Independence Day-2025</strong>
                    </div>
                </div>
            </div>
        `;

        // Insert the scroll container after the clicked element
        element.insertAdjacentHTML('afterend', scrollContainerHtml);

        // On mobile, scroll to show the expanded content
        if (window.innerWidth <= 768) {
            element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        console.log('Showing Smart Drill scroll container');
    }
};

// Add function to show/hide Republic Day links
window.showRepublicDayLinks = function (element) {
    // Check if sub-options already exist
    const existingSubOptions = element.parentNode.querySelectorAll('.sub-dropdown-option');

    if (existingSubOptions.length > 0) {
        // Hide all sub-options
        existingSubOptions.forEach(option => option.remove());
        console.log('Hiding Republic Day links');
    } else {
        // Create sub-options container with all the links (you can add Republic Day links here)
        const subOptionsHtml = `
            <div class="sub-dropdown-option">
                <strong>Republic Day links will be added here</strong>
            </div>
        `;

        // Insert the sub-options after the clicked element
        element.insertAdjacentHTML('afterend', subOptionsHtml);
        console.log('Showing Republic Day links');
    }
};

// Add function to show/hide Rifle Drill links
window.showRifleDrillLinks = function (element) {
    // Check if sub-options already exist
    const existingSubOptions = element.parentNode.querySelectorAll('.sub-dropdown-option');

    if (existingSubOptions.length > 0) {
        // Hide all sub-options
        existingSubOptions.forEach(option => option.remove());
        console.log('Hiding Rifle Drill links');
    } else {
        // Create sub-options container with all the links
        const subOptionsHtml = `
            <div class="sub-dropdown-option" onclick="openLink('https://youtu.be/FpVfyq5JJYI?si=AU4YyT1i5K3rH357')" ontouchstart="this.style.backgroundColor='#90caf9'" ontouchend="this.style.backgroundColor=''" >
                <strong>Republic Day-2017</strong>
            </div>
            <div class="sub-dropdown-option" onclick="openLink('https://youtu.be/pFXsJm9-EJE?si=HTc40tWa8RIHfB5a')" ontouchstart="this.style.backgroundColor='#90caf9'" ontouchend="this.style.backgroundColor=''" >
                <strong>Republic Day-2023</strong>
            </div>
            <div class="sub-dropdown-option" onclick="openLink('https://youtu.be/-B6TEeoqyQo?si=zXP0bf0It3EYZjvA')" ontouchstart="this.style.backgroundColor='#90caf9'" ontouchend="this.style.backgroundColor=''" >
                <strong>Republic Day-2024</strong>
            </div>
        `;

        // Insert the sub-options after the clicked element
        element.insertAdjacentHTML('afterend', subOptionsHtml);

        // On mobile, scroll to show the expanded content
        if (window.innerWidth <= 768) {
            element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        console.log('Showing Rifle Drill links');
    }
};

// Add function to show/hide Cane Drill links
window.showCaneDrillLinks = function (element) {
    // Check if sub-options already exist
    const existingSubOptions = element.parentNode.querySelectorAll('.sub-dropdown-option');

    if (existingSubOptions.length > 0) {
        // Hide all sub-options
        existingSubOptions.forEach(option => option.remove());
        console.log('Hiding Cane Drill links');
    } else {
        // Create sub-options container with all the links
        const subOptionsHtml = `
            <div class="sub-dropdown-option" onclick="openLink('https://youtu.be/ML-NH2wbrk8?si=x3SKYIIhmimlE8wm')" ontouchstart="this.style.backgroundColor='#90caf9'" ontouchend="this.style.backgroundColor=''" >
                <strong>Republic Day-2024</strong>
            </div>
        `;

        // Insert the sub-options after the clicked element
        element.insertAdjacentHTML('afterend', subOptionsHtml);

        // On mobile, scroll to show the expanded content
        if (window.innerWidth <= 768) {
            element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        console.log('Showing Cane Drill links');
    }
};

// Function to initialize drill activity functionality
function initializeDrillActivity() {
    console.log('Initializing drill activity...');
    const drillActivityCard = document.querySelector('#activities .activity-card:first-child');

    if (drillActivityCard) {
        console.log('Found drill activity card:', drillActivityCard);

        if (!drillActivityCard.classList.contains('initialized')) {
            console.log('Initializing drill activity for the first time...');
            // Mark as initialized to avoid duplicate processing
            drillActivityCard.classList.add('initialized', 'expandable-activity');

            // Make the header clickable
            const cardHeader = drillActivityCard.querySelector('h3');
            if (cardHeader) {
                cardHeader.style.cursor = 'pointer';

                // Create dropdown container
                const dropdownDiv = document.createElement('div');
                dropdownDiv.className = 'activity-dropdown';
                dropdownDiv.innerHTML = `
                    <div class="dropdown-option" onclick="showSmartDrillLinks(this)">
                        <strong>Smart Drill</strong>
                    </div>
                    <div class="dropdown-option" onclick="showCaneDrillLinks(this)">
                        <strong>Cane Drill</strong>
                    </div>
                    <div class="dropdown-option" onclick="showRifleDrillLinks(this)">
                        <strong>Rifle Drill</strong>
                    </div>
                `;

                // Add the dropdown to the card
                drillActivityCard.appendChild(dropdownDiv);

                // Add click handler to toggle main dropdown
                cardHeader.addEventListener('click', function (e) {
                    e.stopPropagation();
                    const dropdown = drillActivityCard.querySelector('.activity-dropdown');
                    if (dropdown.style.display === 'block' || dropdown.classList.contains('expanded')) {
                        dropdown.classList.remove('expanded');
                        dropdown.style.display = 'none';
                        // Hide any sub-options when closing main dropdown
                        const subOptions = dropdown.querySelectorAll('.sub-dropdown-option');
                        subOptions.forEach(option => option.remove());
                    } else {
                        dropdown.classList.add('expanded');
                        dropdown.style.display = 'block';

                        // On mobile, scroll to show the expanded content
                        if (window.innerWidth <= 768) {
                            dropdown.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }
                    }
                    console.log('Main drill dropdown toggle clicked');
                });

                console.log('Successfully initialized drill activity');
            }
        } else {
            console.log('Drill activity already initialized');
        }
    } else {
        console.log('No drill activity card found yet');
    }
}

// Use MutationObserver to detect when React has rendered the activity section
document.addEventListener('DOMContentLoaded', function () {
    // Try immediately first
    console.log('DOM Content Loaded - Attempting to initialize drill activity...');
    setTimeout(initializeDrillActivity, 500);

    // Set up observer to handle React re-renders
    const observer = new MutationObserver(function (mutations) {
        console.log('Mutation observed, checking for activities section...');
        mutations.forEach(function (mutation) {
            if (mutation.type === 'childList') {
                mutation.addedNodes.forEach(function (node) {
                    if (node.nodeType === 1) {
                        // Check if this node or its children contain the activities section
                        if (node.id === 'activities' || node.querySelector('#activities')) {
                            console.log('Found activities section, initializing drill activity...');
                            setTimeout(initializeDrillActivity, 100);
                        }
                    }
                });
            }
        });
    });

    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Also periodically check if the element appears (fallback)
    console.log('Setting up periodic check for drill activity...');
    setInterval(function () {
        initializeDrillActivity();
    }, 1000);
});