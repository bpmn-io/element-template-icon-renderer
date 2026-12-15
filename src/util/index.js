import {
  getBusinessObject,
  is
} from 'bpmn-js/lib/util/ModelUtil';

/**
 * Get icon defined on a moddle element.
 *
 * @param { ModdleElement } element
 * @param { string } iconProperty
 *
 * @return { string }
 */
export function getModelerTemplateIcon(element, iconProperty) {
  iconProperty = iconProperty || 'zeebe:modelerTemplateIcon';

  const businessObject = getBusinessObject(element);

  return businessObject.get(iconProperty) || (
    is(element, 'bpmn:Participant') && businessObject.get('processRef')?.get(iconProperty)
  ) || undefined;
}
