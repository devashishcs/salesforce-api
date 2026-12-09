import * as dmUtils from "./dm-utils";
declare var DM_PROPERTIES: any;

/*
* title : "root",
* inputType : "JSON",
*/
interface Root {
    firstName: string
    lastName: string
    email: string
    phone: string
}

/*
* title : "root",
* outputType : "JSON",
*/
interface OutputRoot {
    records: {
        attributes: {
            type: string
            referenceId: string
        }
        FirstName: string
        LastName: string
        Email: string
        Phone: string
    }[]
}

/**
 * functionName : map_S_root_S_root
 * inputVariable : inputroot
*/
export function mapFunction(input: Root[]): OutputRoot {
    return {
        records: mapRootArrayToObjectArray(input)
    };
}

function mapRootArrayToObjectArray(input: Root[]): OutputRoot["records"] {
    return input
        .filter(inputItem => inputItem !== null)
        .map((inputItem, index) => ({
            attributes: {
                type: "Contact",
                referenceId: "ref" + index
            },
            FirstName: inputItem.firstName,
            LastName: inputItem.lastName,
            Email: inputItem.email,
            Phone: inputItem.phone
        }));
}
