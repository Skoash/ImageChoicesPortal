import { LightningElement, api } from 'lwc';
import { FlowNavigationNextEvent } from 'lightning/flowSupport';
import resumeHelpResource from '@salesforce/resourceUrl/resumeHelp';
import portalLoginResource from '@salesforce/resourceUrl/portalLogin';

export default class ChoiceTiles extends LightningElement {
    @api selectedOption;

    resumeHelpUrl = resumeHelpResource;
    portalLoginUrl = portalLoginResource;

    showModal = false; // controls modal visibility

    // Login tile → go to next Flow screen
    handleLoginClick() {
        this.selectedOption = 'login';
        this.dispatchEvent(new FlowNavigationNextEvent());
    }

    // Resume Help tile → open modal
    handleResumeHelpClick(event) {
        if (event && typeof event.stopPropagation === 'function') {
            event.stopPropagation();
        }
        this.showModal = true;

        // Accessibility: focus the confirm button after render
        window.setTimeout(() => {
            const btn = this.template.querySelector('[data-action="confirm"]');
            if (btn) btn.focus();
        }, 0);
    }

    // Handle modal button clicks (Cancel or Continue)
    handleModalAction(event) {
        const action = event.currentTarget.dataset.action;

        if (action === 'cancel') {
            this.showModal = false;
            return;
        }

        if (action === 'confirm') {
            this.showModal = false;
            window.open('https://skills.careerhighways.com/skills', '_self');
        }
    }

    // Backdrop click closes modal
    handleBackdropClick(event) {
        if (event.target.classList.contains('modal-backdrop')) {
            this.showModal = false;
        }
    }

    // Escape key closes modal
    handleKeydown(event) {
        if (this.showModal && event.key === 'Escape') {
            this.showModal = false;
        }
    }
}