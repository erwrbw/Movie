// pages/more-movie/index.js
let {moreData} = require('../../utils/data')

Page({
  /**
   * 页面的初始数据
   */
  data: {
    moreData: [],
    hidden: true
  },

  getData() {
    let page = this.data.page
    this.setData({
      hidden: false
    })
    setTimeout(()=> {
      // api = 地址 ？ page = page
      this.setData({
        hidden: true,
        moreData: moreData
      })
    },2000)
  },

  // 上拉加载功能  重点
  loadMore() {
    this.setData({
      hidden: false
    })
    setTimeout(()=> {
      this.setData({
        hidden: true,
        moreData: this.data.moreData.concat(moreData)
      })
    },2000)
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options);
    // 重点
    wx.setNavigationBarTitle({
      title: options.title,
    })
    this.getData()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})