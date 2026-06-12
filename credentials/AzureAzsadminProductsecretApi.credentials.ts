import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminProductsecretApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminProductsecretApi';

        displayName = 'Azure Azsadmin Productsecret API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminProductsecret/azure-azsadmin-productsecret.png', dark: 'file:../nodes/AzureAzsadminProductsecret/azure-azsadmin-productsecret.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Productsecret API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
