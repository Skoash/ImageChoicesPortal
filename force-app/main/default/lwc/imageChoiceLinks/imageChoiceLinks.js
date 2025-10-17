import { LightningElement, api, track } from 'lwc';
import UploadDocumentsResource from '@salesforce/resourceUrl/UploadDocuments';
import UpdateProfileResource from '@salesforce/resourceUrl/UpdateProfile';
import ReviewApplicationsResource from '@salesforce/resourceUrl/ReviewApplications';
import LogOutResource from '@salesforce/resourceUrl/LogOut';
import Column2Resource from '@salesforce/resourceUrl/column2';

export default class ImageChoiceLinks extends LightningElement {
    @api rcsk; // Flow variable passed in
    @track rcskValue; // reactive copy to ensure re-render

    renderedCallback() {
        // Update rcskValue once rcsk is passed from Flow
        if (this.rcsk && this.rcsk !== this.rcskValue) {
            this.rcskValue = this.rcsk;
        }
    }

    // Four images in column 1
    get leftImages() {
        const rcskParam = this.rcskValue ? this.rcskValue : '';
        return [
            {
                alt: 'Files',
                src: UploadDocumentsResource,
                url: `https://skills.tfaforms.net/117/?FA=${rcskParam}&tfa_482=true`
            },
            {
                alt: 'Profile',
                src: UpdateProfileResource,
                url: `https://skills.tfaforms.net/105/?FA=${rcskParam}&tfa_482=true`
            },
            {
                alt: 'Applications',
                src: ReviewApplicationsResource,
                //url: `https://skills.tfaforms.net/132/?CID=${rcskParam}&tfa_482=true`
                url: `https://sfcf.my.site.com/skillsportal/s/reviewapplications/?CID=${rcskParam}&tfa_482=true`
            },
            {
                alt: 'Logout',
                src: LogOutResource,
                url: `https://skillsforchicago.org`
            }
        ];
    }

    // One large image in column 2
    get rightImage() {
        return {
            alt: 'Skills for Chicago',
            src: Column2Resource,
            url: `https://skillsforchicago.org`
        };
    }

    handleClick(event) {
        const url = event.currentTarget.dataset.url;
        window.open(url, '_blank'); // Open link in new tab
    }
}