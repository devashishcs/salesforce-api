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
    allOrNone: boolean
    compositeRequest: {
        method: string
        url: string
        referenceId: string
        body: {
            FirstName: string
            LastName: string
            Email: string
            Phone: string
        }
    }[]
}

/**
 * functionName : map_S_root_S_root
 * inputVariable : inputroot
*/
export function mapFunction(input: Root[]): OutputRoot {
    return {
        allOrNone: false,
        compositeRequest: mapRootArrayToCompositeRequest(input)
    };
}

function mapRootArrayToCompositeRequest(input: Root[]): OutputRoot["compositeRequest"] {
    return input
        .filter(inputItem => inputItem !== null)
        .map((inputItem, index) => ({
            method: "POST",
            url: "/services/data/v60.0/sobjects/Contact",
            referenceId: "ref" + index,
            body: {
                FirstName: inputItem.firstName,
                LastName: inputItem.lastName,
                Email: inputItem.email,
                Phone: inputItem.phone
            }
        }));
}

