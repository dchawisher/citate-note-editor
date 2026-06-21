import { encodeObject, formatCitation } from '../utils';

class HighlightView {
	constructor(node, view, getPos, options) {
		this.node = node;
		this.options = options;
		
		this.dom = document.createElement('span');
		this.contentDOM = this.dom;
		
		this.updateAttributes();
		this.updateCitation();
	}

	updateAttributes() {
		let annotation = this.node.attrs.annotation;
		this.dom.className = ['highlight', this.node.attrs.colorClass].filter(Boolean).join(' ');

		let encodedAnnotation = encodeObject(annotation);
		if (encodedAnnotation) {
			this.dom.setAttribute('data-annotation', encodedAnnotation);
		}
		else {
			this.dom.removeAttribute('data-annotation');
		}
	}
	
	updateCitation() {
		let formattedCitation = '';
		if (this.node.attrs.annotation && this.node.attrs.annotation.citationItem) {
			try {
				let citationItem = JSON.parse(JSON.stringify(this.node.attrs.annotation.citationItem));
				let citation = {
					citationItems: [citationItem],
					properties: {}
				};

				this.options.metadata.fillCitationItemsWithData(citation.citationItems);
				let missingItemData = citation.citationItems.find(x => !x.itemData);
				if (!missingItemData) {
					formattedCitation = formatCitation(citation);
				}
			}
			catch (e) {
			}
		}

		if (formattedCitation) {
			this.dom.title = formattedCitation;
		} else {
			this.dom.removeAttribute('title');
		}
	}
	
	update(node) {
		if (node.type !== this.node.type) {
			return false;
		}
		this.node = node;
		this.updateAttributes();
		this.updateCitation();
		return true;
	}
}

export default function (options) {
	return function (node, view, getPos) {
		return new HighlightView(node, view, getPos, options);
	};
}
