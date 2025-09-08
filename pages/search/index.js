// pages/search/index.js
let {moreData} = require('../../utils/data')

Page({

  /**
   * 页面的初始数据
   */
  data: {
    serachData: [],
    searchContent: '',
    scrollHeight: 0
  },

  searchMovie(e) {
    console.log(e.detail.value);
    // 01 获取内容
    // var searchContent = e.detail.value
    // 02 请求数据
    // wx.request({
    //   url: 'url',
    //   method: 'get',
    //   data: {
    //     searchContent: searchContent
    //   },
    //   success: function(res) {
    //     this.setData({
    //       searchData: res.data
    //       searchContent: e.detail.value
    //     })
    //   }
    // })
    this.setData({
      serachData: moreData,
      searchContent: e.detail.value
    })
  },

  cancelSearch() {
    // 清空输入框
    this.setData({
      searchContent: ""
    })
    // 取消搜索操作
    wx.navigateBack({
      url: '../index/index.wxml'
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 创建对象
    const query = wx.createSelectorQuery()
    // 获取搜索框元素
    query.select(".search_box").boundingClientRect()
    query.exec((res)=> {
      // 同步获取系统屏幕信息
      console.log(wx.getSystemInfoSync());
      var winHeight = wx.getSystemInfoSync().windowHeight
      this.setData({
        scrollHeight: winHeight - res[0].height
      })
    })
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