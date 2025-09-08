// pages/personal/index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatarURL: defaultAvatarUrl,
      nickName: '',
      province: 0,
      region: []
    },
    provinces: ['请选择','辽宁省','四川省','浙江省','广东省'],
    hasUserInfo: false,  // 未登录
    // wx.canIUse 检查 getUserProfile接口能否使用
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNickname: wx.canIUse('input.type.nickname'),
  },

  onChooseAvator(e) {
    const { avatarUrl } = e.detail
    const { nickName } = this.data.userInfo
    // console.log(Boolean(nickName && avatarUrl && avatarUrl !== defaultAvatarUrl));
    this.setData({
      // userInfo: {...this.data.userInfo, avatarURL: e.detail.avatarUrl}
      "userInfo.avatarURL": avatarUrl,
      hasUserInfo: Boolean(nickName && avatarUrl && avatarUrl !== defaultAvatarUrl)
    })
  },

  onInputChange(e) {
    const nickName = e.detail.value
    const { avatarURL } = this.data.userInfo
    // console.log(nickName && avatarURL && avatarURL !== defaultAvatarUrl);
    this.setData({
      // userInfo: {...this.data.userInfo, nickName: e.detail.value}
      "userInfo.nickName": nickName,
      hasUserInfo: nickName && avatarURL && avatarURL !== defaultAvatarUrl
    })
  },

  handleChangeProvince(e) {
    const key_province = e.detail.value
    this.setData({
      "userInfo.province": key_province
    })
  },

  bindRegionChange(e) {
    console.log(e.detail);
    this.setData({
      "userInfo.region": e.detail.value
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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