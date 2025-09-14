import LightningDatatable from "lightning/datatable";
import customNameTemplate from './customName.html';
import customRankTemplate from './customRank.html';
import customImageTemplate from './customImage.html';

export default class CustomDataTableOverrideCmp extends LightningDatatable {
    static customTypes={
        customName:{
            template: customNameTemplate,
            standardCellLayout: true,
            typeAttributes:["Name"]
        },
        customRank:{
            template: customRankTemplate,
            standardCellLayout: true,
            typeAttributes:["RankIcon"]
        },
        customPicture:{
            template: customImageTemplate,
            standardCellLayout: true,
            typeAttributes:["Image"]
        }
    }
}