import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminProductsecret implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Productsecret',
                name: 'N8nDevAzureAzsadminProductsecret',
                icon: { light: 'file:./azure-azsadmin-productsecret.png', dark: 'file:./azure-azsadmin-productsecret.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Deployment Admin Client.',
                defaults: { name: 'Azure Azsadmin Productsecret' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminProductsecretApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
