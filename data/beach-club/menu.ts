export const menuListData = (pagedata: any, data: any) => {
  return {
    subtitle: pagedata.title,
    title: pagedata.description,
    list: data.menu,
  }
}
